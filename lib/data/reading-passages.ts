export interface ReadingQuestion {
  id: number
  type: 'tfng' | 'mcq'
  text: string
  options: string[]
  answer: string
}

export interface ReadingPassage {
  id: number
  title: string
  category: 'Academic' | 'General Training'
  difficulty: 'Easy' | 'Medium' | 'Hard'
  time: number
  topics: string[]
  excerpt: string
  text: string
  questions: ReadingQuestion[]
}

export const readingPassages: ReadingPassage[] = [
  // ────────────────────────────────────────────────────────────────────
  // PASSAGE 1 — The Science of Sleep
  // ────────────────────────────────────────────────────────────────────
  {
    id: 1,
    title: 'The Science of Sleep',
    category: 'Academic',
    difficulty: 'Medium',
    time: 20,
    topics: ['True/False/NG', 'Multiple Choice', 'Detail Questions'],
    excerpt: 'An exploration of sleep cycles, the glymphatic system, and the cognitive consequences of sleep deprivation.',
    text: `Sleep is one of the most fundamental biological needs shared by virtually all complex animals. Despite spending approximately one third of our lives asleep, scientists continue to make surprising discoveries about why we sleep and what the brain accomplishes during this seemingly passive state. Research conducted over the past two decades has fundamentally changed our understanding of sleep's role in health, cognition, and emotional regulation.

The human sleep cycle consists of several distinct stages that repeat throughout the night. These include light sleep (NREM stages 1 and 2), deep slow-wave sleep (NREM stage 3), and REM (Rapid Eye Movement) sleep. Throughout a typical night, a healthy adult cycles through these stages four to six times, with each cycle lasting approximately 90 minutes. During REM sleep, the brain becomes remarkably active — nearly as active as when awake — and most vivid dreaming occurs. A crucial feature of REM sleep is that the voluntary muscles of the body become temporarily paralysed, a state known as atonia, which researchers believe evolved to prevent individuals from physically acting out their dreams.

One of the most significant recent discoveries concerns the brain's glymphatic system. This specialised waste-clearance network becomes substantially more active during sleep, flushing out harmful proteins including beta-amyloid and tau — both of which accumulate in the brains of Alzheimer's disease patients. This finding suggests that chronic sleep deprivation may carry serious long-term neurological consequences that extend well beyond next-day fatigue.

Sleep deprivation has thoroughly documented effects on cognitive performance. Even moderate restriction — defined as six hours or fewer per night — significantly impairs attention, working memory, and decision-making ability. A landmark study at the University of Pennsylvania demonstrated that subjects restricted to six hours of sleep nightly for two weeks performed as poorly on standardised cognitive tests as subjects who had remained continuously awake for 24 hours. Crucially, the sleep-deprived group consistently underestimated their own level of impairment, illustrating that humans are unreliable judges of their own sleep-related cognitive decline.

From an evolutionary standpoint, the question of why animals evolved to spend long periods in a vulnerable, unconscious state remains debated. One prominent theory proposes that sleep functions primarily as a period of synaptic consolidation, during which the brain reinforces important neural connections and eliminates redundant ones — a process sometimes called synaptic homeostasis. Another hypothesis emphasises the energy-conservation value of sleep, noting that basal metabolic rates drop measurably during non-REM stages.

Culturally, sleeping fewer hours is often glorified in achievement-oriented societies as a badge of productivity. However, accumulating scientific evidence challenges this perception. The World Health Organisation and the American Academy of Sleep Medicine recommend that adults obtain seven to nine hours of sleep per night. Insufficient sleep is now associated with increased risks of obesity, type 2 diabetes, cardiovascular disease, and depression — conditions that impose enormous costs on individuals and healthcare systems alike.`,
    questions: [
      { id: 1,  type: 'tfng', text: 'Scientists have fully explained why humans need to sleep.',                                               options: ['True','False','Not Given'], answer: 'False' },
      { id: 2,  type: 'tfng', text: 'A typical adult sleep cycle lasts approximately 90 minutes.',                                             options: ['True','False','Not Given'], answer: 'True'  },
      { id: 3,  type: 'tfng', text: 'During REM sleep, voluntary muscles become temporarily paralysed.',                                       options: ['True','False','Not Given'], answer: 'True'  },
      { id: 4,  type: 'tfng', text: 'The glymphatic system is more active during waking hours than during sleep.',                             options: ['True','False','Not Given'], answer: 'False' },
      { id: 5,  type: 'tfng', text: 'Beta-amyloid and tau proteins are beneficial to brain function.',                                         options: ['True','False','Not Given'], answer: 'False' },
      { id: 6,  type: 'mcq',  text: 'According to the University of Pennsylvania study, subjects who slept six hours nightly for two weeks:',  options: ['Showed improved reaction times','Performed as poorly as those awake for 24 hours','Accurately measured their own impairment','Reported feeling very tired'], answer: 'Performed as poorly as those awake for 24 hours' },
      { id: 7,  type: 'mcq',  text: 'The synaptic homeostasis theory suggests that sleep primarily serves to:',                                options: ['Lower body temperature','Reinforce and eliminate neural connections','Boost the immune system','Increase energy storage'], answer: 'Reinforce and eliminate neural connections' },
      { id: 8,  type: 'mcq',  text: 'What is the recommended amount of sleep for adults, according to health organisations?',                  options: ['5–6 hours per night','6–7 hours per night','7–9 hours per night','9–11 hours per night'], answer: '7–9 hours per night' },
      { id: 9,  type: 'mcq',  text: 'How does the passage describe attitudes toward limited sleep in achievement-oriented societies?',          options: ['Scientifically justified','A sign of productive ambition','Universally criticised','Linked to better health'], answer: 'A sign of productive ambition' },
      { id: 10, type: 'mcq',  text: 'Which of the following is NOT listed as a health risk associated with insufficient sleep?',               options: ['Obesity','Cardiovascular disease','Type 2 diabetes','Improved memory consolidation'], answer: 'Improved memory consolidation' },
      { id: 11, type: 'mcq',  text: 'The word "atonia" in paragraph three refers to:',                                                        options: ['A stage of deep sleep','Temporary muscle paralysis during REM sleep','A type of brain wave','A memory consolidation process'], answer: 'Temporary muscle paralysis during REM sleep' },
      { id: 12, type: 'mcq',  text: 'Why does the author describe the sleep-deprived group\'s self-assessment as significant?',               options: ['They overestimated their impairment','They accurately judged their performance','They underestimated their own cognitive decline','They requested more sleep'], answer: 'They underestimated their own cognitive decline' },
      { id: 13, type: 'mcq',  text: 'The main purpose of the passage is to:',                                                                 options: ['Criticise people who sleep too little','Explain why dreaming occurs during REM sleep','Present scientific evidence for the importance of adequate sleep','Describe evolutionary theories about animal behaviour'], answer: 'Present scientific evidence for the importance of adequate sleep' },
    ],
  },

  // ────────────────────────────────────────────────────────────────────
  // PASSAGE 2 — Urban Agriculture
  // ────────────────────────────────────────────────────────────────────
  {
    id: 2,
    title: 'Urban Agriculture: Growing Food in Cities',
    category: 'Academic',
    difficulty: 'Hard',
    time: 20,
    topics: ['True/False/NG', 'Multiple Choice', 'Matching Information'],
    excerpt: 'How cities worldwide are integrating food production into architecture, policy, and urban planning to address food security.',
    text: `As global urbanisation accelerates — with the United Nations projecting that 68 percent of the world's population will live in cities by 2050 — questions about food security, environmental sustainability, and community resilience have become increasingly urgent. Urban agriculture, broadly defined as the cultivation, processing, and distribution of food within or around cities, has emerged as a multifaceted response to these pressures.

Urban farming takes many forms. Rooftop gardens, once novelties, are now actively promoted by municipal governments in cities including Singapore, Copenhagen, and New York. Vertical farms — multi-storey indoor facilities that use hydroponic or aeroponic systems and artificial lighting — can yield up to 100 times more produce per square metre than conventional outdoor fields while using approximately 95 percent less water. Community gardens in underutilised urban land parcels provide fresh produce for local residents and, importantly, serve as social hubs that strengthen neighbourhood cohesion.

Proponents of urban agriculture cite several interconnected benefits. First, locally grown food dramatically reduces "food miles" — the distance produce travels from farm to consumer — thereby cutting transportation-related carbon emissions. Second, urban farms can reduce the urban heat island effect: green roofs and vertical gardens lower surface temperatures by absorbing solar radiation and releasing moisture through evapotranspiration. Third, food-producing green spaces improve stormwater management by absorbing rainfall that would otherwise overwhelm drainage infrastructure.

Critics, however, raise legitimate concerns. The energy demands of indoor vertical farms — particularly for artificial lighting — can be substantial. A 2021 analysis published in Nature Food found that lettuce grown in vertical farms produced four to six times more greenhouse gas emissions per kilogram than lettuce grown in heated greenhouses, though proponents counter that ongoing improvements in LED efficiency and renewable energy integration are rapidly narrowing this gap. Land competition also presents a challenge: prime urban real estate commands prices that make commercial urban farming economically precarious without substantial public subsidy.

Policy responses have varied considerably by jurisdiction. Singapore, facing acute land constraints, has mandated that 30 percent of produce consumed domestically be grown locally by 2030 — a target known as "30 by 30". Several European cities have incorporated urban farming provisions into their zoning regulations, requiring new commercial developments above a certain floor area to include productive green roofs. In contrast, many cities in the developing world have historically treated urban food growing informally, without formal recognition or support.

Despite the challenges, momentum is growing. Investment in urban agriculture technology exceeded $1.5 billion globally in 2023, and research institutions from MIT to Wageningen University have established dedicated urban food systems research programmes. Whether urban agriculture can meaningfully contribute to global food security or remains a supplementary niche will depend significantly on continued technological innovation, supportive policy frameworks, and changing consumer attitudes toward locally produced food.`,
    questions: [
      { id: 1,  type: 'tfng', text: 'The UN projects that more than two-thirds of the world\'s population will live in cities by 2050.',        options: ['True','False','Not Given'], answer: 'True'  },
      { id: 2,  type: 'tfng', text: 'Vertical farms use more water per square metre than conventional outdoor farms.',                         options: ['True','False','Not Given'], answer: 'False' },
      { id: 3,  type: 'tfng', text: 'Community gardens exclusively serve the purpose of providing food for local residents.',                   options: ['True','False','Not Given'], answer: 'False' },
      { id: 4,  type: 'tfng', text: 'The 2021 Nature Food analysis found that vertical farm lettuce produced fewer emissions than greenhouse lettuce.', options: ['True','False','Not Given'], answer: 'False' },
      { id: 5,  type: 'tfng', text: 'Singapore aims to grow 30 percent of its consumed produce domestically by 2030.',                         options: ['True','False','Not Given'], answer: 'True'  },
      { id: 6,  type: 'mcq',  text: 'Vertical farms are described as capable of yielding how much more produce per square metre than conventional fields?', options: ['Up to 10 times more','Up to 50 times more','Up to 100 times more','Up to 200 times more'], answer: 'Up to 100 times more' },
      { id: 7,  type: 'mcq',  text: 'Which environmental benefit of urban farming is NOT mentioned in the passage?',                           options: ['Reducing food miles','Lowering urban heat island effect','Improving stormwater management','Reducing noise pollution'], answer: 'Reducing noise pollution' },
      { id: 8,  type: 'mcq',  text: 'Critics of vertical farms argue that their main environmental drawback is:',                              options: ['Excessive water use','High energy demands for artificial lighting','Land competition with housing','Reduced biodiversity'], answer: 'High energy demands for artificial lighting' },
      { id: 9,  type: 'mcq',  text: 'How did several European cities respond to urban agriculture in their planning policies?',                options: ['Banned rooftop gardens in commercial areas','Required new developments to include productive green roofs','Provided free land for community gardens','Subsidised all urban farming costs'], answer: 'Required new developments to include productive green roofs' },
      { id: 10, type: 'mcq',  text: 'The term "food miles" in paragraph three refers to:',                                                    options: ['The caloric content of transported food','The distance produce travels from farm to consumer','The number of countries food passes through','Annual food trade statistics'], answer: 'The distance produce travels from farm to consumer' },
      { id: 11, type: 'mcq',  text: 'Investment in urban agriculture technology in 2023 was reported to exceed:',                             options: ['$500 million','$1 billion','$1.5 billion','$3 billion'], answer: '$1.5 billion' },
      { id: 12, type: 'mcq',  text: 'What does the author suggest is a key economic challenge facing commercial urban farming?',               options: ['Insufficient consumer demand','High land costs making farming financially difficult without subsidies','Lack of farming expertise in cities','Insufficient variety of crops'], answer: 'High land costs making farming financially difficult without subsidies' },
      { id: 13, type: 'mcq',  text: 'The author\'s overall attitude toward urban agriculture can best be described as:',                       options: ['Strongly opposed','Uncritically enthusiastic','Cautiously optimistic','Completely neutral'], answer: 'Cautiously optimistic' },
    ],
  },

  // ────────────────────────────────────────────────────────────────────
  // PASSAGE 3 — Artificial Intelligence in Medicine
  // ────────────────────────────────────────────────────────────────────
  {
    id: 3,
    title: 'Artificial Intelligence in Modern Medicine',
    category: 'Academic',
    difficulty: 'Hard',
    time: 20,
    topics: ['True/False/NG', 'Multiple Choice', 'Detail Questions'],
    excerpt: 'The expanding role of AI in diagnostics, drug discovery, and personalised treatment — along with the ethical questions it raises.',
    text: `Artificial intelligence is transforming medicine at an extraordinary pace, offering capabilities that were inconceivable a generation ago. From interpreting medical images to predicting patient deterioration in intensive care units, AI systems are demonstrating performance that, in some specific tasks, equals or surpasses that of experienced clinicians. Yet the integration of AI into healthcare also raises profound ethical, regulatory, and practical questions that the medical community is only beginning to address.

In diagnostic imaging, deep learning algorithms have achieved particularly striking results. A landmark 2019 study published in Nature Medicine demonstrated that an AI system could detect diabetic retinopathy — a leading cause of blindness — from retinal photographs with 90 percent sensitivity, compared to an average of 75 percent for ophthalmologists. Similarly, Google's DeepMind developed an AI capable of detecting over 50 eye conditions from optical coherence tomography scans with accuracy matching world-leading eye specialists. Radiology departments worldwide are now piloting AI tools to help detect early-stage cancers in mammograms and CT scans, tasks where the stakes of missing a diagnosis are extremely high.

AI is also reshaping drug discovery, historically one of the most expensive and time-consuming phases of pharmaceutical development. Traditional drug development takes an average of 12 years and costs approximately $2.6 billion per approved medicine. AI systems can screen millions of molecular compounds in days — a task that would take human chemists decades. In 2020, the company Insilico Medicine used an AI platform to identify a novel drug candidate for idiopathic pulmonary fibrosis in just 46 days. AlphaFold, developed by DeepMind, solved the protein-folding problem — a challenge that had defeated scientists for 50 years — enabling researchers to understand disease mechanisms at the molecular level with unprecedented speed.

Despite these advances, significant limitations remain. AI diagnostic systems are trained on historical datasets that may reflect existing biases in healthcare — for example, algorithms trained predominantly on data from light-skinned patients have shown reduced accuracy when applied to patients with darker skin tones. The "black box" problem presents another challenge: many deep learning systems cannot explain why they reach a particular conclusion, making it difficult for clinicians to validate or trust their outputs in life-critical decisions.

Regulatory frameworks have struggled to keep pace with AI innovation. In the United States, the FDA has cleared over 500 AI-based medical devices, but critics argue that approval processes designed for traditional software are inadequate for adaptive AI systems that continuously learn from new data. The European Union's AI Act, enacted in 2024, classifies medical AI as "high risk" and requires transparency, robustness testing, and human oversight — a more cautious approach that some innovators argue will slow beneficial adoption.

The future of AI in medicine likely lies not in replacing physicians but in augmenting their capabilities — handling high-volume, pattern-recognition tasks so that clinicians can focus on complex judgement, patient communication, and ethical decision-making. Realising this potential will require not only technical progress but sustained collaboration between engineers, clinicians, ethicists, and regulators.`,
    questions: [
      { id: 1,  type: 'tfng', text: 'The 2019 Nature Medicine study found that the AI system outperformed all ophthalmologists in detecting diabetic retinopathy.', options: ['True','False','Not Given'], answer: 'Not Given' },
      { id: 2,  type: 'tfng', text: 'Traditional drug development takes an average of 12 years and costs approximately $2.6 billion.',          options: ['True','False','Not Given'], answer: 'True'  },
      { id: 3,  type: 'tfng', text: 'AlphaFold solved the protein-folding problem, which had challenged scientists for 50 years.',             options: ['True','False','Not Given'], answer: 'True'  },
      { id: 4,  type: 'tfng', text: 'AI diagnostic systems have shown equal accuracy across all patient demographic groups.',                    options: ['True','False','Not Given'], answer: 'False' },
      { id: 5,  type: 'tfng', text: 'The EU\'s AI Act classifies medical AI systems as low risk.',                                             options: ['True','False','Not Given'], answer: 'False' },
      { id: 6,  type: 'mcq',  text: 'DeepMind\'s eye-disease AI was designed to detect how many eye conditions?',                             options: ['Over 20','Over 50','Over 100','Over 200'], answer: 'Over 50' },
      { id: 7,  type: 'mcq',  text: 'The "black box" problem in AI refers to:',                                                               options: ['Systems that work only in low-light environments','Systems that cannot explain their reasoning','Systems that require large data inputs','Systems vulnerable to hacking'], answer: 'Systems that cannot explain their reasoning' },
      { id: 8,  type: 'mcq',  text: 'Insilico Medicine\'s AI identified a drug candidate for idiopathic pulmonary fibrosis in:',              options: ['46 days','6 months','12 years','3 years'], answer: '46 days' },
      { id: 9,  type: 'mcq',  text: 'What bias issue with AI diagnostic systems does the passage identify?',                                   options: ['Overdiagnosis of rare diseases','Reduced accuracy for patients with darker skin tones','Preference for younger patients','Errors in treating male patients'], answer: 'Reduced accuracy for patients with darker skin tones' },
      { id: 10, type: 'mcq',  text: 'According to the passage, the future role of AI in medicine is most likely to:',                         options: ['Completely replace physicians','Focus on administrative tasks only','Augment physicians\' capabilities','Be limited to drug discovery'], answer: 'Augment physicians\' capabilities' },
      { id: 11, type: 'mcq',  text: 'How many AI-based medical devices had the FDA cleared at the time of writing?',                          options: ['Over 50','Over 200','Over 500','Over 1,000'], answer: 'Over 500' },
      { id: 12, type: 'mcq',  text: 'Critics of US FDA approval processes for AI argue that existing processes are:',                          options: ['Too slow for any software','Designed for traditional software and inadequate for adaptive AI','Too lenient for all medical devices','Sufficient for current AI systems'], answer: 'Designed for traditional software and inadequate for adaptive AI' },
      { id: 13, type: 'mcq',  text: 'The passage implies that realising AI\'s full potential in medicine will require:',                       options: ['Removing all regulatory requirements','Collaboration between engineers, clinicians, ethicists, and regulators','Focusing exclusively on diagnostic imaging','Reducing costs of AI development'], answer: 'Collaboration between engineers, clinicians, ethicists, and regulators' },
    ],
  },

  // ────────────────────────────────────────────────────────────────────
  // PASSAGE 4 — The Amazon Rainforest
  // ────────────────────────────────────────────────────────────────────
  {
    id: 4,
    title: 'The Amazon: Earth\'s Green Engine',
    category: 'Academic',
    difficulty: 'Medium',
    time: 20,
    topics: ['True/False/NG', 'Multiple Choice', 'Summary Questions'],
    excerpt: 'The ecological importance of the Amazon basin, the threats it faces from deforestation, and the concept of tipping points.',
    text: `The Amazon basin — covering approximately 6.7 million square kilometres across nine South American nations — contains the largest tropical rainforest on Earth. Housing an estimated 10 percent of all species on the planet and cycling vast quantities of water and carbon, it functions as a crucial regulator of global climate patterns. Scientists increasingly refer to the Amazon not merely as a forest but as a living system — an "Earth engine" — whose continued functioning is essential to planetary stability.

The Amazon's carbon dynamics are staggering in scale. The forest stores an estimated 150 to 200 billion tonnes of carbon in its biomass and soils, roughly five times total annual global fossil fuel emissions. Healthy Amazon forests act as significant carbon sinks, absorbing more carbon dioxide through photosynthesis than they release through decomposition and respiration. However, large-scale deforestation reverses this process: burned and degraded forests release stored carbon, turning what was once a carbon sink into a carbon source. A 2021 study in Nature found that portions of the Amazon had already begun releasing more carbon than they absorbed due to deforestation and climate-induced droughts — a disturbing milestone.

The Amazon also plays an essential role in generating its own rainfall through a process known as "flying rivers." Trees release enormous quantities of water vapour through transpiration; this moisture travels westward on air currents before falling as rain, sustaining agriculture and drinking water supplies in parts of South America far from the forest itself. Research by Brazilian scientist Antonio Nobre suggests that these flying rivers transport more fresh water than the Amazon River itself, making the forest a critical piece of the continent's hydrological infrastructure.

Deforestation rates in the Amazon have fluctuated with changing political climates. After declining sharply between 2004 and 2012 — partly due to strengthened enforcement of Brazil's Forest Code and satellite-based monitoring programmes — rates rebounded under administrations less committed to environmental protection. Between 2019 and 2022, deforestation in the Brazilian Amazon reached levels not seen since the early 2000s. The change of government in Brazil in 2023 brought renewed commitments to reducing deforestation, and early data suggested a significant decline.

Scientists are deeply concerned about the concept of a "tipping point" — a threshold beyond which the Amazon could transition from a humid tropical forest to a drier savannah-like ecosystem. Some researchers believe that if deforestation removes more than 20 to 25 percent of the forest — a level the Brazilian Amazon is approaching — the disruption to local rainfall patterns could become self-reinforcing, causing further dieback even in areas not directly cleared. Such a transition would have catastrophic consequences not only for biodiversity but also for the hundreds of millions of people whose livelihoods and water supplies depend on the forest's continued functioning.

International cooperation has emerged as a critical component of Amazon protection efforts. The Amazon Fund, financed primarily by Norway and Germany, channels payments to Brazil conditional on measured reductions in deforestation rates — a model of results-based finance that has gained increasing international attention as a potential template for tropical forest protection globally.`,
    questions: [
      { id: 1,  type: 'tfng', text: 'The Amazon basin covers approximately 6.7 million square kilometres across nine South American nations.',   options: ['True','False','Not Given'], answer: 'True'  },
      { id: 2,  type: 'tfng', text: 'The Amazon stores more carbon than the entire African continent\'s forests combined.',                      options: ['True','False','Not Given'], answer: 'Not Given' },
      { id: 3,  type: 'tfng', text: 'A 2021 Nature study found that parts of the Amazon had begun releasing more carbon than they absorbed.',   options: ['True','False','Not Given'], answer: 'True'  },
      { id: 4,  type: 'tfng', text: 'Antonio Nobre\'s research suggests that flying rivers carry more fresh water than the Amazon River itself.', options: ['True','False','Not Given'], answer: 'True'  },
      { id: 5,  type: 'tfng', text: 'Deforestation rates in the Amazon have consistently increased every year since 2000.',                      options: ['True','False','Not Given'], answer: 'False' },
      { id: 6,  type: 'mcq',  text: 'How much carbon does the Amazon store in its biomass and soils, according to the passage?',               options: ['50–80 billion tonnes','100–130 billion tonnes','150–200 billion tonnes','250–300 billion tonnes'], answer: '150–200 billion tonnes' },
      { id: 7,  type: 'mcq',  text: 'The term "flying rivers" refers to:',                                                                    options: ['Amazon tributaries flowing westward','Water vapour released by trees that travels as atmospheric moisture','Underground water channels','Seasonal flood patterns in the basin'], answer: 'Water vapour released by trees that travels as atmospheric moisture' },
      { id: 8,  type: 'mcq',  text: 'What contributed to the sharp decline in deforestation between 2004 and 2012?',                          options: ['International sanctions on Brazil','Strengthened enforcement of the Forest Code and satellite monitoring','Reduced economic demand for farmland','A significant decline in Brazil\'s population'], answer: 'Strengthened enforcement of the Forest Code and satellite monitoring' },
      { id: 9,  type: 'mcq',  text: 'At what deforestation threshold do researchers fear a potential tipping point could occur?',               options: ['10–15 percent','20–25 percent','30–35 percent','40–45 percent'], answer: '20–25 percent' },
      { id: 10, type: 'mcq',  text: 'The Amazon Fund is primarily financed by:',                                                              options: ['The United States and China','The United Nations','Norway and Germany','Brazil and Argentina'], answer: 'Norway and Germany' },
      { id: 11, type: 'mcq',  text: 'What would be a consequence of the Amazon transitioning to a savannah-like ecosystem?',                   options: ['Increased rainfall across South America','Catastrophic loss of biodiversity and disruption of water supplies','Higher carbon storage in soils','More land available for sustainable agriculture'], answer: 'Catastrophic loss of biodiversity and disruption of water supplies' },
      { id: 12, type: 'mcq',  text: 'In what year did a new Brazilian government bring renewed commitments to reducing deforestation?',         options: ['2019','2021','2022','2023'], answer: '2023' },
      { id: 13, type: 'mcq',  text: 'The Amazon Fund model is described as a potential template for:',                                         options: ['Urban farming globally','Tropical forest protection internationally','Carbon trading markets in Europe','Wildlife conservation in Africa'], answer: 'Tropical forest protection internationally' },
    ],
  },

  // ────────────────────────────────────────────────────────────────────
  // PASSAGE 5 — The Psychology of Decision Making
  // ────────────────────────────────────────────────────────────────────
  {
    id: 5,
    title: 'The Psychology of Decision Making',
    category: 'Academic',
    difficulty: 'Medium',
    time: 20,
    topics: ['True/False/NG', 'Multiple Choice', 'Matching Features'],
    excerpt: 'How cognitive biases, dual-process theory, and behavioural economics explain why humans often make irrational choices.',
    text: `For centuries, economists assumed that humans were fundamentally rational agents who consistently made decisions that maximised their own self-interest. This model, known as Homo economicus, predicted that given sufficient information, people would always choose the option offering the greatest expected benefit. Over the past 50 years, however, research in cognitive psychology and behavioural economics has comprehensively dismantled this assumption, revealing that human decision-making is far more complex, contextual, and systematically flawed than classical economic theory supposed.

The psychologists Daniel Kahneman and Amos Tversky were instrumental in documenting the systematic biases that distort human judgement. Their Prospect Theory, developed in 1979, demonstrated that people do not evaluate outcomes in terms of absolute gains or losses but relative to a reference point. Crucially, losses feel approximately twice as painful as equivalent gains feel pleasurable — a phenomenon called loss aversion. This asymmetry explains many seemingly irrational financial behaviours, from holding onto losing investments too long to purchasing unnecessary insurance.

Kahneman later developed a broader framework distinguishing two modes of thinking: System 1 (fast, automatic, intuitive, emotionally driven) and System 2 (slow, deliberate, analytical, effortful). He argued that System 1, while efficient in routine situations, is the source of most cognitive biases because it relies on mental shortcuts, or heuristics, rather than rigorous analysis. When people judge the likelihood of an event by how easily examples come to mind — the availability heuristic — they systematically overestimate the probability of dramatic, memorable events (such as plane crashes) and underestimate mundane but statistically more likely risks (such as car accidents).

Anchoring is another powerful bias: people's estimates are disproportionately influenced by the first number they encounter, even when that number is clearly arbitrary. In one classic experiment, participants who first spun a wheel that stopped at 65 gave significantly higher estimates of the percentage of African countries in the United Nations than those whose wheel stopped at 10. The irrelevant anchor exerted a substantial pull on subsequent judgement.

The framing effect demonstrates that how a choice is presented can completely reverse people's preferences. Respondents told that a medical procedure has a "90 percent survival rate" respond far more positively than those told it has a "10 percent mortality rate" — despite the statements being mathematically equivalent. Political and commercial communicators routinely exploit this tendency to nudge people toward desired conclusions.

Behavioural economics has moved from academic discovery to practical policy application. "Nudge theory," championed by Richard Thaler and Cass Sunstein, argues that carefully designed choice architectures — default options, strategic placement of information, social norm comparisons — can steer people toward beneficial decisions without restricting their freedom. Examples include automatically enrolling employees in pension schemes (with the option to opt out) and placing healthier food options at eye level in cafeterias. Such interventions have demonstrated measurable improvements in savings rates, organ donation, and energy conservation across dozens of countries.`,
    questions: [
      { id: 1,  type: 'tfng', text: 'Classical economic theory assumed that humans always make rational decisions to maximise self-interest.',     options: ['True','False','Not Given'], answer: 'True'  },
      { id: 2,  type: 'tfng', text: 'Prospect Theory was developed by Kahneman and Tversky in 1979.',                                           options: ['True','False','Not Given'], answer: 'True'  },
      { id: 3,  type: 'tfng', text: 'According to Prospect Theory, gains feel twice as pleasurable as equivalent losses feel painful.',          options: ['True','False','Not Given'], answer: 'False' },
      { id: 4,  type: 'tfng', text: 'System 2 thinking is described as fast, automatic, and emotionally driven.',                               options: ['True','False','Not Given'], answer: 'False' },
      { id: 5,  type: 'tfng', text: 'The anchoring effect shows that irrelevant numbers influence people\'s subsequent estimates.',              options: ['True','False','Not Given'], answer: 'True'  },
      { id: 6,  type: 'mcq',  text: 'Loss aversion refers to the finding that losses feel approximately how many times more painful than equivalent gains?', options: ['Equally painful','Twice as painful','Three times as painful','Four times as painful'], answer: 'Twice as painful' },
      { id: 7,  type: 'mcq',  text: 'The availability heuristic causes people to:',                                                            options: ['Overestimate dramatic, memorable events','Underestimate the likelihood of plane crashes','Ignore statistical information entirely','Make decisions based solely on recent events'], answer: 'Overestimate dramatic, memorable events' },
      { id: 8,  type: 'mcq',  text: 'In the anchoring experiment, participants who saw the wheel stop at 65 gave:',                            options: ['Lower estimates than those who saw 10','Higher estimates than those who saw 10','The same estimates regardless of the wheel','Estimates based only on their existing knowledge'], answer: 'Higher estimates than those who saw 10' },
      { id: 9,  type: 'mcq',  text: 'The framing effect demonstrates that:',                                                                   options: ['People always prefer positive framing','How a choice is presented can reverse people\'s preferences','Numerical data is always interpreted accurately','Framing has no effect on medical decisions'], answer: 'How a choice is presented can reverse people\'s preferences' },
      { id: 10, type: 'mcq',  text: '"Nudge theory" was championed by:',                                                                       options: ['Kahneman and Tversky','Richard Thaler and Cass Sunstein','Daniel Kahneman alone','Homo economicus researchers'], answer: 'Richard Thaler and Cass Sunstein' },
      { id: 11, type: 'mcq',  text: 'Which is given as an example of a "nudge" intervention?',                                                 options: ['Banning unhealthy food in cafeterias','Automatically enrolling employees in pension schemes with an opt-out option','Imposing taxes on irrational financial decisions','Mandating psychology classes in schools'], answer: 'Automatically enrolling employees in pension schemes with an opt-out option' },
      { id: 12, type: 'mcq',  text: 'The term "Homo economicus" in the opening paragraph refers to:',                                          options: ['The study of human behaviour in economics','The classical model of humans as rational self-interest maximisers','A specific economic theory from the 20th century','A criticism of behavioural economics'], answer: 'The classical model of humans as rational self-interest maximisers' },
      { id: 13, type: 'mcq',  text: 'The passage suggests that nudge interventions have:',                                                      options: ['Failed in most real-world applications','Shown measurable improvements in several countries','Been rejected by most governments','Only worked in academic research settings'], answer: 'Shown measurable improvements in several countries' },
    ],
  },

  // ────────────────────────────────────────────────────────────────────
  // PASSAGE 6 — Renewable Energy Transition
  // ────────────────────────────────────────────────────────────────────
  {
    id: 6,
    title: 'The Global Renewable Energy Transition',
    category: 'Academic',
    difficulty: 'Medium',
    time: 20,
    topics: ['True/False/NG', 'Multiple Choice', 'Detail Questions'],
    excerpt: 'The rapid growth of solar and wind power, challenges of grid integration, and the geopolitics of the energy transition.',
    text: `The global energy system is undergoing its most rapid transformation since the Industrial Revolution. Solar photovoltaic (PV) and wind power have evolved from expensive, subsidised novelties into the cheapest sources of electricity generation in history. The International Energy Agency (IEA) reported in 2023 that the cost of solar electricity has fallen by more than 90 percent over the previous decade, driven by manufacturing scale, improved efficiency, and intensifying competition among global suppliers.

Solar and wind are now being deployed at a scale that would have seemed implausible a decade ago. In 2023, global additions of renewable electricity capacity reached a record 295 gigawatts, surpassing the combined generating capacity of all nuclear power plants ever built. China alone accounts for roughly 60 percent of global solar manufacturing capacity, a dominance that reflects decades of deliberate industrial policy, cheap manufacturing labour, and aggressive export financing.

The intermittency of solar and wind power — the fact that they generate electricity only when the sun shines or wind blows — poses the central technical challenge to deep decarbonisation of electricity grids. Grid operators must balance supply and demand in real time, and high penetrations of variable renewables require flexible backup capacity. Multiple solutions are being pursued simultaneously: long-duration battery storage (including grid-scale lithium-ion systems and emerging technologies such as iron-air batteries), pumped hydropower, interconnection of grids across wider geographic areas to smooth variability, and demand response systems that incentivise large energy users to shift consumption to periods of surplus generation.

The energy transition also carries significant geopolitical implications. Fossil fuel-dependent nations face potential economic disruption as global demand for oil, gas, and coal declines — a process the IEA suggests may already be underway, with demand for all three fuels projected to peak before 2030 under current policies. Meanwhile, new dependencies are emerging around the minerals essential for clean energy technologies: lithium, cobalt, nickel, and rare earth elements needed for batteries, solar panels, and wind turbine magnets. The Democratic Republic of Congo controls over 70 percent of global cobalt production, while China dominates the processing of many critical minerals — creating supply chain vulnerabilities that are driving substantial investment in mining and processing diversification.

Public investment has accelerated significantly in major economies. The United States' Inflation Reduction Act (2022) committed approximately $369 billion to clean energy investment over ten years through tax credits and direct subsidies — the largest climate investment in US history. The European Union's REPowerEU plan similarly aims to accelerate renewables deployment in response to the energy security crisis triggered by Russia's invasion of Ukraine. Analysts at BloombergNEF project that global clean energy investment will exceed $1.7 trillion annually by 2030.

The transition, while accelerating, faces persistent challenges: permitting delays, grid infrastructure bottlenecks, workforce shortages in installation and manufacturing, and the political difficulty of managing the social and economic disruption in communities dependent on fossil fuel industries. The pace and equity of the transition will significantly shape whether the world limits warming to the 1.5°C threshold established by the Paris Agreement.`,
    questions: [
      { id: 1,  type: 'tfng', text: 'The cost of solar electricity fell by more than 90 percent over the decade prior to 2023.',               options: ['True','False','Not Given'], answer: 'True'  },
      { id: 2,  type: 'tfng', text: 'In 2023, global renewable capacity additions exceeded the combined capacity of all nuclear plants ever built.', options: ['True','False','Not Given'], answer: 'True'  },
      { id: 3,  type: 'tfng', text: 'China accounts for approximately 80 percent of global solar manufacturing capacity.',                     options: ['True','False','Not Given'], answer: 'False' },
      { id: 4,  type: 'tfng', text: 'The Democratic Republic of Congo controls over 70 percent of global cobalt production.',                  options: ['True','False','Not Given'], answer: 'True'  },
      { id: 5,  type: 'tfng', text: 'The US Inflation Reduction Act committed $500 billion to clean energy over ten years.',                   options: ['True','False','Not Given'], answer: 'False' },
      { id: 6,  type: 'mcq',  text: 'The main technical challenge posed by solar and wind power is:',                                          options: ['Their high upfront costs','Their intermittent generation','Their land use requirements','Their environmental impact on wildlife'], answer: 'Their intermittent generation' },
      { id: 7,  type: 'mcq',  text: 'Which of the following is NOT mentioned as a solution to grid intermittency?',                           options: ['Long-duration battery storage','Pumped hydropower','Nuclear power as backup','Grid interconnection across wider areas'], answer: 'Nuclear power as backup' },
      { id: 8,  type: 'mcq',  text: 'The IEA projects that demand for fossil fuels will peak:',                                               options: ['After 2040','Between 2030 and 2040','Before 2030','It has already peaked permanently'], answer: 'Before 2030' },
      { id: 9,  type: 'mcq',  text: 'REPowerEU was developed partly in response to:',                                                         options: ['The US Inflation Reduction Act','Russia\'s invasion of Ukraine','China\'s dominance in solar manufacturing','The failure of nuclear power expansion'], answer: 'Russia\'s invasion of Ukraine' },
      { id: 10, type: 'mcq',  text: 'BloombergNEF projects global clean energy investment to exceed what amount annually by 2030?',            options: ['$500 billion','$1 trillion','$1.7 trillion','$3 trillion'], answer: '$1.7 trillion' },
      { id: 11, type: 'mcq',  text: 'Iron-air batteries are mentioned in the passage as:',                                                    options: ['The dominant current storage technology','An emerging long-duration storage technology','A solution already widely deployed','A technology that has been abandoned'], answer: 'An emerging long-duration storage technology' },
      { id: 12, type: 'mcq',  text: 'Which mineral is NOT listed as essential for clean energy technologies?',                                 options: ['Lithium','Cobalt','Platinum','Nickel'], answer: 'Platinum' },
      { id: 13, type: 'mcq',  text: 'According to the passage, the Paris Agreement\'s temperature target is:',                                 options: ['1°C above pre-industrial levels','1.5°C above pre-industrial levels','2°C above pre-industrial levels','2.5°C above pre-industrial levels'], answer: '1.5°C above pre-industrial levels' },
    ],
  },

  // ────────────────────────────────────────────────────────────────────
  // PASSAGE 7 — Climate Change and Migration
  // ────────────────────────────────────────────────────────────────────
  {
    id: 7,
    title: 'Climate Change and Human Migration',
    category: 'Academic',
    difficulty: 'Hard',
    time: 20,
    topics: ['True/False/NG', 'Multiple Choice', 'Sentence Completion'],
    excerpt: 'How rising sea levels, extreme weather, and agricultural disruption are driving new patterns of human displacement.',
    text: `Human migration has always been driven by a combination of "push" factors — conditions that make a current location untenable — and "pull" factors that make alternative destinations attractive. Climate change is systematically intensifying push factors across multiple dimensions: rising sea levels are threatening low-lying coastlines and island nations, extreme heat events are rendering agricultural land less productive and outdoor labour dangerous, and changes in precipitation patterns are producing both more severe floods and more prolonged droughts.

The scale of potential climate-driven displacement is contested but potentially enormous. The World Bank's 2021 Groundswell report projected that, without significant climate action and development investment, up to 216 million people within their own countries could be forced to move by 2050 — predominantly in Sub-Saharan Africa, South Asia, and Latin America. A more optimistic scenario, combining deep emissions reductions with inclusive development, could reduce this figure by more than 80 percent. These projections represent internal displacement only; cross-border climate migration could add substantially to the total.

Distinguishing "climate migrants" from those fleeing poverty, conflict, or other drivers of migration is methodologically complex. Migration decisions rarely result from a single cause; they emerge from intersecting pressures. A smallholder farmer in Bangladesh who moves to Dhaka may be responding simultaneously to declining crop yields from salinisation, flooding of farmland, lack of economic opportunities, and the example set by neighbours who migrated earlier. Attributing this movement solely to climate change or solely to economic factors misrepresents the reality. Researchers increasingly prefer the term "climate-influenced migration" to acknowledge this complexity.

Sea-level rise presents particularly acute challenges for low-lying nations. The Maldives, with an average elevation of less than one metre above sea level, faces the prospect of widespread uninhabitability within this century under high-emission scenarios. The island nation of Tuvalu has taken the unprecedented step of negotiating a treaty with New Zealand that provides Tuvaluans with residency rights, workforce access, and social services — effectively creating a pathway for the migration of an entire nation. Fiji, similarly threatened, has begun the planned relocation of entire coastal villages to higher ground.

In contrast to sudden-onset disasters such as cyclones and floods — which trigger immediate displacement — slow-onset changes including desertification, salinisation of agricultural land, and gradual sea-level rise produce incremental migration that is less visible in public discourse but potentially more consequential in the long run. These slow-onset processes rarely generate the humanitarian response that dramatic disasters provoke, yet the cumulative disruption they cause may be far greater.

International legal frameworks have not kept pace with the realities of climate displacement. The 1951 Refugee Convention, which forms the basis of international refugee law, does not recognise climate change as a basis for refugee status — meaning that climate migrants have no established legal pathway to international protection equivalent to that available to those fleeing persecution. Calls to extend or supplement the Convention to address climate displacement have gained traction in academic and advocacy circles, but face significant political resistance from potential host countries concerned about creating open-ended migration obligations.`,
    questions: [
      { id: 1,  type: 'tfng', text: 'The World Bank\'s Groundswell report was published in 2021.',                                             options: ['True','False','Not Given'], answer: 'True'  },
      { id: 2,  type: 'tfng', text: 'The World Bank projected up to 216 million internal climate migrants by 2050 without significant action.', options: ['True','False','Not Given'], answer: 'True'  },
      { id: 3,  type: 'tfng', text: 'Cross-border climate migration is projected to be smaller in scale than internal displacement.',           options: ['True','False','Not Given'], answer: 'Not Given' },
      { id: 4,  type: 'tfng', text: 'The Maldives has an average elevation of less than one metre above sea level.',                           options: ['True','False','Not Given'], answer: 'True'  },
      { id: 5,  type: 'tfng', text: 'The 1951 Refugee Convention currently recognises climate change as a basis for refugee status.',          options: ['True','False','Not Given'], answer: 'False' },
      { id: 6,  type: 'mcq',  text: 'The term "climate-influenced migration" is preferred by researchers because it:',                         options: ['Is simpler to define legally','Acknowledges the complex, intersecting causes of migration','Excludes economic factors from analysis','Is used in the 1951 Refugee Convention'], answer: 'Acknowledges the complex, intersecting causes of migration' },
      { id: 7,  type: 'mcq',  text: 'The treaty negotiated between Tuvalu and New Zealand provides Tuvaluans with:',                          options: ['Full citizenship rights','Financial compensation for climate damage','Residency rights, workforce access, and social services','Temporary refugee status only'], answer: 'Residency rights, workforce access, and social services' },
      { id: 8,  type: 'mcq',  text: 'Which of the following is described as a "slow-onset" climate change process?',                           options: ['Cyclones','Floods','Desertification','Storm surges'], answer: 'Desertification' },
      { id: 9,  type: 'mcq',  text: 'According to the passage, sudden-onset disasters differ from slow-onset changes in that they:',           options: ['Affect fewer people overall','Trigger immediate displacement and humanitarian response','Are more difficult to predict','Have less long-term consequences'], answer: 'Trigger immediate displacement and humanitarian response' },
      { id: 10, type: 'mcq',  text: 'The optimistic World Bank scenario suggests the figure of 216 million could be reduced by:',              options: ['More than 20 percent','More than 50 percent','More than 80 percent','More than 95 percent'], answer: 'More than 80 percent' },
      { id: 11, type: 'mcq',  text: 'Which region is NOT mentioned in the World Bank report as particularly vulnerable to internal climate displacement?', options: ['Sub-Saharan Africa','South Asia','Latin America','North America'], answer: 'North America' },
      { id: 12, type: 'mcq',  text: 'Fiji\'s response to climate threats has been to:',                                                       options: ['Negotiate a treaty with Australia','Begin relocating coastal villages to higher ground','Build sea walls around all coastal areas','Apply for refugee status internationally'], answer: 'Begin relocating coastal villages to higher ground' },
      { id: 13, type: 'mcq',  text: 'Why do calls to extend the 1951 Refugee Convention face political resistance?',                           options: ['Host countries fear creating open-ended migration obligations','The Convention was recently updated to include all environmental migrants','There is no scientific consensus on climate migration','International law already covers climate migrants'], answer: 'Host countries fear creating open-ended migration obligations' },
    ],
  },

  // ────────────────────────────────────────────────────────────────────
  // PASSAGE 8 — History of the Internet (General Training)
  // ────────────────────────────────────────────────────────────────────
  {
    id: 8,
    title: 'From ARPANET to the Internet of Things',
    category: 'General Training',
    difficulty: 'Easy',
    time: 20,
    topics: ['True/False/NG', 'Multiple Choice', 'Chronological Order'],
    excerpt: 'The development of the internet from its military origins through the World Wide Web to the connected world of today.',
    text: `Few technologies have transformed human society as profoundly or as rapidly as the internet. In little more than half a century, what began as a military communications experiment in the United States has grown into a global infrastructure connecting over 5.4 billion people — roughly two thirds of the world's population — and generating trillions of dollars of economic activity each year.

The origins of the internet lie in ARPANET, a project funded by the US Defense Department's Advanced Research Projects Agency in the late 1960s. ARPANET was designed to enable multiple computers to communicate with each other over a network, using a technique called packet switching — breaking data into small packets that travel independently across the network and are reassembled at the destination. The first successful message transmitted over ARPANET was sent on 29 October 1969 between the University of California, Los Angeles, and the Stanford Research Institute. The message was intended to be "LOGIN" but the system crashed after the first two letters — making "LO" the first message sent over what would become the internet.

During the 1970s and 1980s, the network expanded primarily within academic and governmental institutions. The development of standardised communication protocols — particularly TCP/IP (Transmission Control Protocol/Internet Protocol), formalised in 1983 — was a crucial milestone, establishing the universal "language" that all devices connected to the internet use to communicate. The adoption of TCP/IP meant that previously separate networks could now interconnect, transforming the collection of individual networks into a true inter-network, or internet.

The invention that made the internet accessible to ordinary people was the World Wide Web, proposed by British computer scientist Tim Berners-Lee at the CERN research laboratory in Switzerland in 1989 and launched publicly in 1991. Berners-Lee developed three foundational technologies: HTML (HyperText Markup Language) for creating web pages, HTTP (HyperText Transfer Protocol) for transmitting them, and URLs (Uniform Resource Locators) for addressing them. Crucially, he made these technologies freely available, without patent or royalty — a decision that he later described as essential to the Web's open, universal character.

The 1990s brought rapid commercialisation. The introduction of user-friendly browsers, beginning with Mosaic in 1993, allowed non-technical users to navigate the Web easily. The "dot-com boom" of the late 1990s saw billions of dollars invested in internet companies, followed by the dot-com crash of 2000–2001, which eliminated many speculative ventures but left a stronger industry in its wake. Survivors of the era — including Google, founded in 1998, and Amazon, founded in 1994 — went on to become among the most valuable companies in history.

Today, the internet is entering a new phase often described as the Internet of Things (IoT): the embedding of internet connectivity into everyday objects, from household appliances and medical devices to industrial sensors and city infrastructure. By 2030, analysts project that over 30 billion devices will be connected to the internet, each generating data that can be analysed to improve efficiency, safety, and quality of life. The challenge for society is to ensure that this increasingly connected world remains secure, equitable, and respectful of individual privacy.`,
    questions: [
      { id: 1,  type: 'tfng', text: 'ARPANET was funded by the US Defense Department\'s Advanced Research Projects Agency.',                   options: ['True','False','Not Given'], answer: 'True'  },
      { id: 2,  type: 'tfng', text: 'The first complete message transmitted over ARPANET was the word "LOGIN".',                               options: ['True','False','Not Given'], answer: 'False' },
      { id: 3,  type: 'tfng', text: 'TCP/IP was formalised as a standard communication protocol in 1983.',                                     options: ['True','False','Not Given'], answer: 'True'  },
      { id: 4,  type: 'tfng', text: 'Tim Berners-Lee proposed the World Wide Web while working at a US university.',                           options: ['True','False','Not Given'], answer: 'False' },
      { id: 5,  type: 'tfng', text: 'Tim Berners-Lee patented his foundational web technologies to ensure controlled development.',            options: ['True','False','Not Given'], answer: 'False' },
      { id: 6,  type: 'mcq',  text: 'Packet switching refers to:',                                                                            options: ['Encrypting data before transmission','Breaking data into packets that travel independently and are reassembled at the destination','Sending data along a single dedicated path','Compressing data to reduce file size'], answer: 'Breaking data into packets that travel independently and are reassembled at the destination' },
      { id: 7,  type: 'mcq',  text: 'The Mosaic browser was significant because it:',                                                         options: ['First implemented TCP/IP','Allowed non-technical users to navigate the Web easily','Was developed by Tim Berners-Lee','Was the first secure web browser'], answer: 'Allowed non-technical users to navigate the Web easily' },
      { id: 8,  type: 'mcq',  text: 'Amazon was founded in which year?',                                                                      options: ['1990','1992','1994','1998'], answer: '1994' },
      { id: 9,  type: 'mcq',  text: 'The "dot-com crash" of 2000–2001 resulted in:',                                                         options: ['The permanent decline of internet commerce','The elimination of many speculative ventures but a stronger remaining industry','The government regulation of all internet companies','The abandonment of the World Wide Web'], answer: 'The elimination of many speculative ventures but a stronger remaining industry' },
      { id: 10, type: 'mcq',  text: 'By 2030, analysts project how many devices will be connected to the internet?',                          options: ['Over 10 billion','Over 20 billion','Over 30 billion','Over 50 billion'], answer: 'Over 30 billion' },
      { id: 11, type: 'mcq',  text: 'Which of the following was NOT developed by Tim Berners-Lee?',                                            options: ['HTML','HTTP','TCP/IP','URLs'], answer: 'TCP/IP' },
      { id: 12, type: 'mcq',  text: 'The internet currently connects approximately what fraction of the world\'s population?',                 options: ['One third','Half','Two thirds','Three quarters'], answer: 'Two thirds' },
      { id: 13, type: 'mcq',  text: 'The passage identifies which challenge as central to the IoT era?',                                       options: ['Reducing energy consumption of connected devices','Ensuring connectivity remains secure, equitable, and privacy-respecting','Increasing the speed of internet connections globally','Developing new programming languages for IoT devices'], answer: 'Ensuring connectivity remains secure, equitable, and privacy-respecting' },
    ],
  },

  // ────────────────────────────────────────────────────────────────────
  // PASSAGE 9 — The Art of Memory (General Training)
  // ────────────────────────────────────────────────────────────────────
  {
    id: 9,
    title: 'The Art of Memory: Ancient Techniques in Modern Life',
    category: 'General Training',
    difficulty: 'Easy',
    time: 20,
    topics: ['True/False/NG', 'Multiple Choice', 'Matching Information'],
    excerpt: 'How ancient Greek and Roman mnemonic techniques are being rediscovered and applied in modern education and cognitive science.',
    text: `Before the widespread availability of writing and later of printing, the ability to retain and retrieve large amounts of information from memory was not merely a useful skill — it was essential for professional success in law, politics, religion, and commerce. The ancient Greeks and Romans developed a sophisticated system of memory training, known in Latin as the "ars memorativa" (the art of memory), that enabled trained practitioners to memorise and recall extraordinary quantities of material with remarkable accuracy.

The foundational technique, known as the "method of loci" or "memory palace," was attributed by ancient writers to the Greek lyric poet Simonides of Ceos, who lived in the sixth and fifth centuries BCE. According to legend, Simonides had left a banquet hall just before its roof collapsed, killing all the guests inside. When rescuers asked him to identify the victims, Simonides found he could recall the precise location of each guest at the table — and discovered that spatial memory could be a powerful vehicle for recalling other types of information.

The method works by associating items to be remembered with specific locations along a familiar mental route — often a building the practitioner knows well, such as their home. To recall a list of items, the practitioner mentally "walks" through the building, retrieving each associated image at its location. The effectiveness of this technique rests on the well-established neuroscientific finding that the hippocampus — the brain region central to memory formation — evolved primarily to encode spatial and navigational information. By converting abstract information into vivid spatial imagery, the method of loci exploits neural circuits that evolution designed for a different purpose.

Modern neuroscience has validated the ancient technique experimentally. A landmark study published in Neuron in 2017 trained non-expert participants in the method of loci over a six-week period and found that they improved their ability to recall sequences of 72 words from an average of 26 words at the start to 62 words at the end — and these improvements persisted six months after training. Crucially, brain imaging showed that trained participants showed neural connectivity patterns increasingly resembling those of the world's top-ranked competitive memorisers.

Today, the method of loci and related mnemonic techniques are practised by participants in the World Memory Championships, an annual competition held since 1991, where competitors memorise seemingly impossible quantities of information — random digits, playing card sequences, names and faces — within strict time limits. The current record for memorising a random sequence of playing cards stands at under 13 seconds.

Beyond competitive memorisation, there is growing interest in applying mnemonic training in educational settings, particularly for students learning vocabulary in foreign languages, medical students memorising anatomy or pharmacology, and elderly individuals seeking to maintain cognitive function. Research suggests that mnemonic training may offer particular benefits for individuals at risk of age-related cognitive decline, though long-term benefits have not yet been definitively established. What the ancient practitioners of the ars memorativa understood intuitively — that memory is a skill that can be systematically trained and improved — is now receiving rigorous scientific endorsement.`,
    questions: [
      { id: 1,  type: 'tfng', text: 'The method of loci is attributed to the Greek poet Simonides of Ceos.',                                   options: ['True','False','Not Given'], answer: 'True'  },
      { id: 2,  type: 'tfng', text: 'Simonides discovered the method of loci after surviving a building collapse.',                             options: ['True','False','Not Given'], answer: 'True'  },
      { id: 3,  type: 'tfng', text: 'The hippocampus is primarily evolved to process emotional rather than spatial memories.',                  options: ['True','False','Not Given'], answer: 'False' },
      { id: 4,  type: 'tfng', text: 'The 2017 Neuron study showed that memory improvements from training persisted six months after training.',  options: ['True','False','Not Given'], answer: 'True'  },
      { id: 5,  type: 'tfng', text: 'The World Memory Championships were first held in 1991.',                                                  options: ['True','False','Not Given'], answer: 'True'  },
      { id: 6,  type: 'mcq',  text: 'The method of loci works by:',                                                                           options: ['Repeating information aloud many times','Associating items to be remembered with specific locations along a familiar mental route','Writing information in organised lists','Using colour-coding to organise memory cues'], answer: 'Associating items to be remembered with specific locations along a familiar mental route' },
      { id: 7,  type: 'mcq',  text: 'The 2017 Neuron study found that trained participants improved their word recall from an average of 26 to:',options: ['42 words','52 words','62 words','72 words'], answer: '62 words' },
      { id: 8,  type: 'mcq',  text: 'Brain imaging of trained participants showed their neural patterns:',                                       options: ['Were identical to untrained participants','Resembled those of top competitive memorisers','Showed no significant changes','Were less efficient than before training'], answer: 'Resembled those of top competitive memorisers' },
      { id: 9,  type: 'mcq',  text: 'The current record for memorising a sequence of playing cards stands at:',                                options: ['Under 30 seconds','Under 20 seconds','Under 13 seconds','Under 5 seconds'], answer: 'Under 13 seconds' },
      { id: 10, type: 'mcq',  text: 'Which group is NOT mentioned as potentially benefiting from mnemonic training?',                          options: ['Foreign language learners','Medical students','Elderly individuals at risk of cognitive decline','Professional athletes'], answer: 'Professional athletes' },
      { id: 11, type: 'mcq',  text: 'Why does the method of loci work, according to the passage?',                                             options: ['It uses repetition to strengthen memory traces','It exploits neural circuits evolved for spatial navigation','It reduces cognitive load by simplifying information','It engages emotional memories which are stronger'], answer: 'It exploits neural circuits evolved for spatial navigation' },
      { id: 12, type: 'mcq',  text: 'Before writing was widespread, a strong memory was described as:',                                         options: ['A rare genetic gift possessed by few individuals','A useful but optional skill','Essential for professional success in law, politics, religion, and commerce','Only important for poets and storytellers'], answer: 'Essential for professional success in law, politics, religion, and commerce' },
      { id: 13, type: 'mcq',  text: 'The author\'s conclusion about ancient memory practitioners is that they:',                               options: ['Exaggerated the effectiveness of their techniques','Understood intuitively what science now endorses rigorously','Relied on supernatural explanations for memory','Were less intelligent than modern students'], answer: 'Understood intuitively what science now endorses rigorously' },
    ],
  },

  // ────────────────────────────────────────────────────────────────────
  // PASSAGE 10 — Space Exploration (General Training)
  // ────────────────────────────────────────────────────────────────────
  {
    id: 10,
    title: 'Space Exploration: From the Moon to Mars',
    category: 'General Training',
    difficulty: 'Easy',
    time: 20,
    topics: ['True/False/NG', 'Multiple Choice', 'Summary Completion'],
    excerpt: 'The history of human spaceflight, the role of private companies in a new space age, and the scientific case for exploring Mars.',
    text: `On 20 July 1969, astronaut Neil Armstrong became the first human to set foot on another world, stepping onto the lunar surface and declaring: "That's one small step for man, one giant leap for mankind." The Apollo 11 mission represented the culmination of a decade-long, nationally driven space race between the United States and the Soviet Union — a competition shaped as much by Cold War geopolitics as by the spirit of scientific exploration. By the time the Apollo programme ended in 1972, twelve astronauts had walked on the Moon.

After the Apollo era, human spaceflight became more routine and more modest in ambition. The focus shifted to Earth orbit: the Soviet Union's Mir space station operated from 1986 to 2001, and the International Space Station (ISS), a joint project involving NASA, the European Space Agency, the Russian space agency Roscosmos, and others, has been continuously crewed since November 2000. The ISS has conducted thousands of scientific experiments in microgravity, advancing knowledge in biology, physics, materials science, and medicine.

The early 21st century has seen the emergence of a new generation of private space companies that are fundamentally changing the economics of space access. SpaceX, founded by Elon Musk in 2002, developed the reusable Falcon 9 rocket and has dramatically reduced the cost of launching cargo and eventually crew to orbit. Where the Space Shuttle cost approximately $54,000 per kilogram to orbit, SpaceX's Falcon 9 brings that figure to around $2,700 — a 95 percent reduction. Blue Origin, founded by Jeff Bezos, and Virgin Galactic, founded by Richard Branson, are pursuing sub-orbital tourism and ultimately orbital spaceflight capabilities.

Mars has emerged as the primary destination for the next phase of human exploration. Both NASA and SpaceX have articulated ambitions to land humans on Mars within the 2030s. The scientific case for Mars is compelling: Mars is the most Earth-like planet in the solar system, with a 24.5-hour day, polar ice caps, and evidence of extensive liquid water in its ancient past. The MOXIE experiment aboard NASA's Perseverance rover, which successfully produced oxygen from the Martian carbon dioxide atmosphere in 2021, demonstrated one technology essential for human presence on Mars.

The challenges of a human mission to Mars are, however, immense. The journey takes six to nine months under current propulsion technologies, during which astronauts would be exposed to levels of cosmic radiation significantly exceeding safe limits established by regulatory agencies. Mars's thin atmosphere and extreme surface temperatures — ranging from -125°C at the poles to 20°C at the equator in summer — require habitats capable of sustaining human life over extended periods. The psychological challenge of isolation during a mission lasting potentially three years — including the surface stay — represents a frontier in human factors research.

Despite these obstacles, the scientific, economic, and philosophical arguments for human exploration beyond Earth are compelling to many. Advocates argue that establishing a self-sustaining human presence on another world represents the ultimate insurance policy against catastrophic risks to civilisation on Earth, as well as an unprecedented stimulus to scientific discovery. Whether driven by governments, private enterprise, or international collaboration, the question appears to be not if humans will reach Mars, but when.`,
    questions: [
      { id: 1,  type: 'tfng', text: 'Neil Armstrong set foot on the Moon on 20 July 1969.',                                                     options: ['True','False','Not Given'], answer: 'True'  },
      { id: 2,  type: 'tfng', text: 'Twelve astronauts walked on the Moon during the Apollo programme.',                                       options: ['True','False','Not Given'], answer: 'True'  },
      { id: 3,  type: 'tfng', text: 'The International Space Station has been continuously crewed since November 2000.',                        options: ['True','False','Not Given'], answer: 'True'  },
      { id: 4,  type: 'tfng', text: 'SpaceX was founded by Jeff Bezos in 2002.',                                                               options: ['True','False','Not Given'], answer: 'False' },
      { id: 5,  type: 'tfng', text: 'The MOXIE experiment produced nitrogen from the Martian atmosphere.',                                     options: ['True','False','Not Given'], answer: 'False' },
      { id: 6,  type: 'mcq',  text: 'The Apollo moon race was driven primarily by:',                                                           options: ['Pure scientific curiosity','Cold War geopolitics and the spirit of exploration','Commercial interests in lunar resources','International scientific collaboration'], answer: 'Cold War geopolitics and the spirit of exploration' },
      { id: 7,  type: 'mcq',  text: 'SpaceX\'s Falcon 9 costs approximately how much per kilogram to orbit?',                                 options: ['$54,000','$27,000','$5,400','$2,700'], answer: '$2,700' },
      { id: 8,  type: 'mcq',  text: 'Which feature makes Mars scientifically compelling as a destination?',                                    options: ['Its proximity to Earth','Its 24.5-hour day, polar ice caps, and evidence of ancient liquid water','Its abundant oxygen atmosphere','Its warm, stable surface temperature'], answer: 'Its 24.5-hour day, polar ice caps, and evidence of ancient liquid water' },
      { id: 9,  type: 'mcq',  text: 'How long would a journey to Mars take under current propulsion technologies?',                            options: ['1–2 months','3–5 months','6–9 months','12–18 months'], answer: '6–9 months' },
      { id: 10, type: 'mcq',  text: 'The extreme surface temperatures on Mars range from:',                                                    options: ['-50°C to 10°C','-125°C to 20°C','-200°C to 0°C','-80°C to 40°C'], answer: '-125°C to 20°C' },
      { id: 11, type: 'mcq',  text: 'The MOXIE experiment demonstrated which capability essential for humans on Mars?',                        options: ['Growing food in Martian soil','Producing water from ice','Producing oxygen from the Martian carbon dioxide atmosphere','Generating electricity from sunlight'], answer: 'Producing oxygen from the Martian carbon dioxide atmosphere' },
      { id: 12, type: 'mcq',  text: 'Advocates for Mars exploration argue that establishing human presence there would:',                       options: ['Be primarily motivated by tourism opportunities','Provide the ultimate insurance against catastrophic risks to civilisation on Earth','Replace international space cooperation','Occur only if driven by private enterprise'], answer: 'Provide the ultimate insurance against catastrophic risks to civilisation on Earth' },
      { id: 13, type: 'mcq',  text: 'The author concludes that the question about humans reaching Mars is:',                                   options: ['Whether it is scientifically possible','Whether governments will fund it','Not if but when','Whether it is ethically justified'], answer: 'Not if but when' },
    ],
  },
]
