export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[]

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string
          full_name: string | null
          avatar_url: string | null
          target_band: number | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id: string
          full_name?: string | null
          avatar_url?: string | null
          target_band?: number | null
        }
        Update: {
          full_name?: string | null
          avatar_url?: string | null
          target_band?: number | null
          updated_at?: string
        }
      }
      practice_results: {
        Row: {
          id: string
          user_id: string
          skill: 'reading' | 'listening' | 'writing' | 'speaking'
          score: number
          band: number
          duration_seconds: number
          completed_at: string
        }
        Insert: {
          user_id: string
          skill: 'reading' | 'listening' | 'writing' | 'speaking'
          score: number
          band: number
          duration_seconds: number
        }
        Update: never
      }
      vocabulary_words: {
        Row: {
          id: string
          word: string
          definition: string
          example: string
          category: string
          difficulty: 'beginner' | 'intermediate' | 'advanced'
        }
        Insert: {
          word: string
          definition: string
          example: string
          category: string
          difficulty: 'beginner' | 'intermediate' | 'advanced'
        }
        Update: never
      }
      user_vocabulary: {
        Row: {
          id: string
          user_id: string
          word_id: string
          learned: boolean
          last_reviewed: string | null
        }
        Insert: {
          user_id: string
          word_id: string
          learned?: boolean
        }
        Update: {
          learned?: boolean
          last_reviewed?: string
        }
      }
    }
  }
}
