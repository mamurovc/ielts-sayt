-- ═══════════════════════════════════════════════════════════════
--  Stats & Leaderboard migration
--  Run in Supabase SQL Editor (after schema.sql + admin-schema.sql)
-- ═══════════════════════════════════════════════════════════════

-- ── 1. Add stats columns to profiles (defaults = 0 for new users) ──
ALTER TABLE public.profiles
  ADD COLUMN IF NOT EXISTS tests_completed    INTEGER      DEFAULT 0     NOT NULL,
  ADD COLUMN IF NOT EXISTS streak             INTEGER      DEFAULT 0     NOT NULL,
  ADD COLUMN IF NOT EXISTS vocab_words_learned INTEGER     DEFAULT 0     NOT NULL,
  ADD COLUMN IF NOT EXISTS total_points       INTEGER      DEFAULT 0     NOT NULL,
  ADD COLUMN IF NOT EXISTS best_band          NUMERIC(2,1) DEFAULT NULL;

-- ── 2. Auto-create profile with all stats = 0 on signup ────────────
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER LANGUAGE plpgsql SECURITY DEFINER SET search_path = public
AS $$
BEGIN
  INSERT INTO public.profiles (
    id, full_name,
    tests_completed, streak, vocab_words_learned, total_points, best_band
  )
  VALUES (
    NEW.id,
    NEW.raw_user_meta_data ->> 'full_name',
    0, 0, 0, 0, NULL
  );
  RETURN NEW;
END;
$$;

-- ── 3. RLS: allow all authenticated users to read profiles (leaderboard) ──
DROP POLICY IF EXISTS "Users can view own profile"                ON public.profiles;
DROP POLICY IF EXISTS "Authenticated users can view all profiles" ON public.profiles;

CREATE POLICY "Authenticated users can view all profiles"
  ON public.profiles FOR SELECT
  USING (auth.uid() IS NOT NULL);

-- ── 4. Trigger: update stats when a practice result is inserted ────
CREATE OR REPLACE FUNCTION public.update_stats_on_practice()
RETURNS TRIGGER LANGUAGE plpgsql AS $$
BEGIN
  UPDATE public.profiles
  SET
    tests_completed = tests_completed + 1,
    total_points    = total_points + ROUND(NEW.band * 10)::INTEGER,
    best_band       = GREATEST(COALESCE(best_band, 0), NEW.band)
  WHERE id = NEW.user_id;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS on_practice_result_insert ON public.practice_results;
CREATE TRIGGER on_practice_result_insert
  AFTER INSERT ON public.practice_results
  FOR EACH ROW EXECUTE FUNCTION public.update_stats_on_practice();

-- ── 5. Trigger: update vocab_words_learned when a word is marked learned ──
CREATE OR REPLACE FUNCTION public.update_vocab_count()
RETURNS TRIGGER LANGUAGE plpgsql AS $$
BEGIN
  UPDATE public.profiles
  SET vocab_words_learned = (
    SELECT COUNT(*) FROM public.user_vocabulary
    WHERE user_id = NEW.user_id AND learned = true
  )
  WHERE id = NEW.user_id;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS on_vocab_update ON public.user_vocabulary;
CREATE TRIGGER on_vocab_update
  AFTER INSERT OR UPDATE ON public.user_vocabulary
  FOR EACH ROW EXECUTE FUNCTION public.update_vocab_count();

-- ── 6. Trigger: recalculate streak when user is active ────────────
CREATE OR REPLACE FUNCTION public.update_streak()
RETURNS TRIGGER LANGUAGE plpgsql AS $$
DECLARE
  v_streak INTEGER := 1;
  v_check  DATE;
BEGIN
  v_check := NEW.activity_date - INTERVAL '1 day';
  LOOP
    EXIT WHEN NOT EXISTS (
      SELECT 1 FROM public.user_activity
      WHERE user_id = NEW.user_id AND activity_date = v_check
    );
    v_streak := v_streak + 1;
    v_check  := v_check - INTERVAL '1 day';
  END LOOP;
  UPDATE public.profiles SET streak = v_streak WHERE id = NEW.user_id;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS on_activity_insert ON public.user_activity;
CREATE TRIGGER on_activity_insert
  AFTER INSERT ON public.user_activity
  FOR EACH ROW EXECUTE FUNCTION public.update_streak();

-- ── 7. Leaderboard view (all authenticated users can read) ─────────
CREATE OR REPLACE VIEW public.leaderboard_view
WITH (security_invoker = true) AS
SELECT
  p.id,
  COALESCE(p.full_name, 'Anonymous') AS full_name,
  p.streak,
  p.tests_completed                   AS sessions,
  p.total_points,
  COALESCE(p.best_band, 0)            AS best_band,
  RANK() OVER (
    ORDER BY p.tests_completed DESC, p.best_band DESC NULLS LAST
  )                                   AS rank
FROM public.profiles p;

-- ── 8. Per-skill leaderboard view ──────────────────────────────────
CREATE OR REPLACE VIEW public.leaderboard_by_skill
WITH (security_invoker = true) AS
SELECT
  pr.user_id,
  pr.skill,
  COALESCE(p.full_name, 'Anonymous') AS full_name,
  p.streak,
  COUNT(pr.id)                        AS sessions,
  MAX(pr.band)                        AS best_band,
  RANK() OVER (
    PARTITION BY pr.skill
    ORDER BY MAX(pr.band) DESC, COUNT(pr.id) DESC
  )                                   AS rank
FROM public.practice_results pr
JOIN public.profiles p ON p.id = pr.user_id
GROUP BY pr.user_id, pr.skill, p.full_name, p.streak;

-- ── 9. Delete all sample / fake data ──────────────────────────────
-- (No fake users were seeded — vocabulary words are legitimate content, keep them)
-- If you added test users manually, delete them from Auth > Users in dashboard.
-- The trigger above will zero-out stats for any user that registers fresh.
