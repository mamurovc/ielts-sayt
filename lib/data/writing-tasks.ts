export interface WritingTask {
  id: number
  task: 'Task 1' | 'Task 2'
  type: string
  difficulty: 'Easy' | 'Medium' | 'Hard'
  title: string
  prompt: string
  time: number
  minWords: number
  criteria: string[]
  tips: string[]
  sampleOutline: string
}

export const writingTasks: WritingTask[] = [
  {
    id: 1,
    task: 'Task 1',
    type: 'Bar Chart',
    difficulty: 'Medium',
    title: 'University Graduates by Field of Study',
    prompt:
      'The bar chart below shows the percentage of university graduates in three different fields of study — Science & Technology, Humanities, and Business & Economics — in three countries (Australia, Canada, and Germany) for the years 2000 and 2020.\n\nSummarise the information by selecting and reporting the main features, and make comparisons where relevant.\n\nWrite at least 150 words.',
    time: 20,
    minWords: 150,
    criteria: [
      'Task Achievement',
      'Coherence & Cohesion',
      'Lexical Resource',
      'Grammatical Range',
    ],
    tips: [
      'Open with an overview sentence that identifies the most significant trend across both years before describing individual bars.',
      'Group your comparisons logically — either by country or by field of study — rather than describing every bar in sequence.',
      'Use precise language to describe differences: "nearly double", "approximately one third", "a marginal increase of two percentage points".',
      'Always compare at least two countries or both time periods in each body paragraph to show analytical depth.',
    ],
    sampleOutline:
      'Introduction: Paraphrase the task and state the two time periods and three countries. Overview: Science & Technology grew in all three countries while Humanities declined; Germany consistently led in Science graduates. Body 1: Compare 2000 data across all three fields and countries, highlighting the highest and lowest values. Body 2: Describe 2020 data, noting the most significant changes (e.g. Canada\'s dramatic rise in Business graduates, Australia\'s decline in Humanities). Conclusion: Briefly restate the dominant trend without introducing new data.',
  },
  {
    id: 2,
    task: 'Task 1',
    type: 'Line Graph',
    difficulty: 'Medium',
    title: 'Global Smartphone Ownership Rates 2010–2023',
    prompt:
      'The line graph below illustrates the percentage of adults who owned a smartphone between 2010 and 2023 across four income groups: High-Income Countries, Upper-Middle-Income Countries, Lower-Middle-Income Countries, and Low-Income Countries.\n\nSummarise the information by selecting and reporting the main features, and make comparisons where relevant.\n\nWrite at least 150 words.',
    time: 20,
    minWords: 150,
    criteria: [
      'Task Achievement',
      'Coherence & Cohesion',
      'Lexical Resource',
      'Grammatical Range',
    ],
    tips: [
      'Identify the overall trend first — all four groups increased over the period — and note the widening or narrowing of the gap between groups.',
      'Use a range of time-related language: "by 2015", "over the following five years", "towards the end of the period", "peaked in".',
      'Describe the rate of change, not just the values: a line that rises steeply is more interesting than one that rises gradually.',
      'Avoid listing every data point; instead, focus on key moments such as the fastest growth phase or where two lines intersect.',
    ],
    sampleOutline:
      'Introduction: Paraphrase and state the time frame and categories. Overview: All groups saw growth; high-income countries maintained the highest ownership throughout, while low-income countries started from a very low base but grew rapidly after 2015. Body 1: Describe the 2010–2015 period — high-income led, others remained low; note any crossover points. Body 2: Cover 2016–2023, emphasising the steep rise in lower-middle and low-income groups and the levelling off of high-income rates near saturation point. End with a comparative statement on the remaining gap by 2023.',
  },
  {
    id: 3,
    task: 'Task 1',
    type: 'Pie Chart',
    difficulty: 'Easy',
    title: 'Energy Consumption by Sector in the UK',
    prompt:
      'The two pie charts below show the proportion of energy consumed by five different sectors — Transport, Domestic (Residential), Industry, Services, and Agriculture — in the United Kingdom in 2000 and 2022.\n\nSummarise the information by selecting and reporting the main features, and make comparisons where relevant.\n\nWrite at least 150 words.',
    time: 20,
    minWords: 150,
    criteria: [
      'Task Achievement',
      'Coherence & Cohesion',
      'Lexical Resource',
      'Grammatical Range',
    ],
    tips: [
      'With two pie charts, always compare the same sector across both years rather than describing each chart separately from start to finish.',
      'Lead with the largest and most changed sectors, as examiners look for the ability to select and prioritise key features.',
      'Use fractions and approximations naturally: "just over a quarter", "roughly half", "less than one in ten".',
      'Write a clear overview after the introduction stating which sector grew most and which declined most — this is essential for a Band 7+ score.',
    ],
    sampleOutline:
      'Introduction: Rephrase the prompt and state the two years. Overview: Transport remained the largest sector in both years; Industry\'s share fell significantly while the Services sector grew. Body 1: Describe the dominant sectors (Transport and Domestic) in 2000 and 2022, making direct comparisons. Body 2: Discuss the smaller sectors — Industry\'s decline, Services\' growth, and Agriculture\'s consistently minor share. Close with a one-sentence summary of the overall shift away from heavy industry towards service-sector energy use.',
  },
  {
    id: 4,
    task: 'Task 1',
    type: 'Process Diagram',
    difficulty: 'Easy',
    title: 'Recycling Plastic Bottles into New Products',
    prompt:
      'The diagram below illustrates the process by which used plastic bottles are collected, sorted, and converted into new consumer products.\n\nSummarise the information by selecting and reporting the main features, and make comparisons where relevant.\n\nWrite at least 150 words.',
    time: 20,
    minWords: 150,
    criteria: [
      'Task Achievement',
      'Coherence & Cohesion',
      'Lexical Resource',
      'Grammatical Range',
    ],
    tips: [
      'Use the passive voice throughout to describe what happens to the material at each stage: "the bottles are crushed", "the flakes are heated".',
      'Sequence your description with clear signposting language: "first", "following this", "once … has been completed", "in the final stage".',
      'Include all stages in order — missing even one stage can reduce your Task Achievement score significantly.',
      'Write an overview that states how many main stages there are and the general journey from waste to finished product, without going into detail.',
    ],
    sampleOutline:
      'Introduction: Paraphrase the task. Overview: The process involves approximately six main stages, beginning with consumer disposal and ending with the manufacture of new plastic items. Body 1: Describe the collection and pre-processing stages — kerbside collection, transportation to sorting facility, separation by plastic type, washing, and shredding into flakes. Body 2: Cover the manufacturing stages — melting the flakes, extrusion into pellets, and moulding into finished products such as clothing fibres, packaging, or new bottles. Note that the cycle can begin again once consumers discard the new products.',
  },
  {
    id: 5,
    task: 'Task 1',
    type: 'Table',
    difficulty: 'Hard',
    title: 'Average Monthly Income and Expenditure in Four Cities',
    prompt:
      'The table below gives information about the average monthly household income and expenditure across five categories — Housing, Food & Groceries, Transport, Healthcare, and Leisure — in four cities: Tokyo, São Paulo, Lagos, and Stockholm, based on data collected in 2023.\n\nSummarise the information by selecting and reporting the main features, and make comparisons where relevant.\n\nWrite at least 150 words.',
    time: 20,
    minWords: 150,
    criteria: [
      'Task Achievement',
      'Coherence & Cohesion',
      'Lexical Resource',
      'Grammatical Range',
    ],
    tips: [
      'Tables contain a large amount of data; be highly selective. Focus on the highest and lowest values in each column and the most interesting cross-city contrasts.',
      'Calculate or comment on proportions where relevant — for example, what percentage of income goes to housing in each city — to show analytical thinking.',
      'Organise your paragraphs by theme (e.g., income comparison, then expenditure patterns) rather than city-by-city, which tends to produce repetitive writing.',
      'Avoid presenting every figure; a response that picks out five or six key comparisons and explains them clearly will score higher than one that lists all numbers.',
    ],
    sampleOutline:
      'Introduction: Rephrase the prompt. Overview: Stockholm households have the highest income and the largest absolute expenditure, while Lagos households earn the least but spend the greatest proportion of their income on food. Body 1: Compare monthly income across the four cities and then discuss housing costs, noting that Tokyo and Stockholm residents spend the most on housing but for very different income-to-cost ratios. Body 2: Contrast food, transport, and healthcare spending, highlighting Lagos\'s high food expenditure relative to income and Stockholm\'s notable spending on leisure, which is negligible in Lagos and São Paulo.',
  },
  {
    id: 6,
    task: 'Task 2',
    type: 'Opinion Essay',
    difficulty: 'Hard',
    title: 'Should University Education Be Free for All Citizens?',
    prompt:
      'In many countries, students are required to pay tuition fees in order to attend university, resulting in significant levels of personal debt upon graduation. Some people believe that governments should fund all university education so that it is free for every citizen.\n\nTo what extent do you agree or disagree with this opinion?\n\nGive reasons for your answer and include any relevant examples from your own knowledge or experience.\n\nWrite at least 250 words.',
    time: 40,
    minWords: 250,
    criteria: [
      'Task Response',
      'Coherence & Cohesion',
      'Lexical Resource',
      'Grammatical Range',
    ],
    tips: [
      'State your position clearly in the introduction and maintain it consistently throughout — avoid switching sides in the conclusion.',
      'Acknowledge the opposing view in one paragraph, then effectively counter it; this demonstrates critical thinking and improves your Task Response score.',
      'Use specific, plausible examples to support each argument: country-level policies (e.g., Germany\'s tuition-free model) or economic data on graduate earnings.',
      'Distinguish between "free at the point of use" and "government-funded" to show sophisticated understanding of the issue — taxpayers still bear the cost.',
    ],
    sampleOutline:
      'Introduction: Paraphrase the debate and state a clear opinion (e.g., largely agree with conditions). Body 1 (Support): Equal access to education promotes social mobility; students from low-income families are currently deterred by debt, reducing talent in high-skilled sectors. Body 2 (Support): Educated workforces boost national productivity and tax revenue, meaning the investment may be self-funding in the long term (reference Scandinavian models). Body 3 (Counterargument + Rebuttal): Critics argue the cost is unsustainable; however, means-tested free tuition or a graduate tax system could make it fiscally viable without burdening all taxpayers equally. Conclusion: Restate position — governments should move towards free higher education with a fair funding mechanism, as the social and economic benefits outweigh the costs.',
  },
  {
    id: 7,
    task: 'Task 2',
    type: 'Discuss Both Views',
    difficulty: 'Medium',
    title: 'Should Young People Work Before Going to University?',
    prompt:
      'Some people think that young people should gain work experience before beginning their university studies, while others believe it is better to go to university directly after completing secondary school.\n\nDiscuss both these views and give your own opinion.\n\nGive reasons for your answer and include any relevant examples from your own knowledge or experience.\n\nWrite at least 250 words.',
    time: 40,
    minWords: 250,
    criteria: [
      'Task Response',
      'Coherence & Cohesion',
      'Lexical Resource',
      'Grammatical Range',
    ],
    tips: [
      'In a "Discuss Both Views" essay you must present arguments for both sides before giving your own opinion — neglecting either side will severely reduce your Task Response band.',
      'Use clear topic sentences to signal which view you are discussing: "Those who advocate taking a gap year argue that…" vs "On the other hand, proponents of direct entry contend that…".',
      'Give your personal opinion in the conclusion and, optionally, briefly signal it in the introduction — do not remain neutral if the question asks for your view.',
      'Develop each view with at least two supporting points and a concrete example, rather than simply listing ideas without explanation.',
    ],
    sampleOutline:
      'Introduction: Introduce the debate and state that both views have merit, with a hint at your own position. Body 1 (View 1 — work first): Practical experience helps students choose the right degree, reduces dropout rates, and builds soft skills such as time management and communication; example: countries like the UK where gap years are common show lower rates of degree regret. Body 2 (View 2 — direct entry): Entering university while academic momentum is high reduces the risk of not returning to study; younger students may also adapt more easily to campus life and graduate earlier, entering the workforce sooner. Body 3 (Own opinion): A brief period of relevant work — internship or structured gap year — offers the best of both worlds without the risk of losing academic habits. Conclusion: Restate that both paths have merit but a structured gap year is preferable for most students.',
  },
  {
    id: 8,
    task: 'Task 2',
    type: 'Problem & Solution',
    difficulty: 'Medium',
    title: 'Rising Obesity Levels in Many Countries',
    prompt:
      'In recent decades, obesity rates have risen sharply in both developed and developing nations, placing an increasing burden on public health systems and reducing quality of life for millions of people.\n\nWhat are the main causes of this problem, and what measures could be taken to address it?\n\nGive reasons for your answer and include any relevant examples from your own knowledge or experience.\n\nWrite at least 250 words.',
    time: 40,
    minWords: 250,
    criteria: [
      'Task Response',
      'Coherence & Cohesion',
      'Lexical Resource',
      'Grammatical Range',
    ],
    tips: [
      'Clearly match your solutions to your causes — if you identify sedentary lifestyles as a cause, your solution should address physical activity directly.',
      'Avoid vague solutions like "the government should do more"; specify what exactly governments, schools, or individuals should do and how.',
      'Balance your essay: spend roughly equal word count on causes and solutions to avoid a one-sided response.',
      'Use hedging language appropriately when discussing causes: "a significant contributing factor is", "this is largely attributable to", rather than stating all claims as absolute facts.',
    ],
    sampleOutline:
      'Introduction: State that obesity is a growing global crisis requiring both individual and systemic responses. Body 1 (Causes): Overconsumption of cheap, calorie-dense processed foods driven by aggressive marketing; increasingly sedentary lifestyles linked to desk-based work and screen time; and reduced access to affordable fresh produce in lower-income communities. Body 2 (Solutions): Governments should introduce taxes on high-sugar and high-fat products (as seen in Mexico\'s sugar tax) and invest in community sports facilities; schools should embed nutrition education and compulsory physical activity; urban planners can prioritise walkable neighbourhoods and cycling infrastructure. Conclusion: Tackling obesity requires a coordinated approach involving policy, education, and individual behaviour change rather than any single intervention.',
  },
  {
    id: 9,
    task: 'Task 2',
    type: 'Advantages & Disadvantages',
    difficulty: 'Easy',
    title: 'Living and Working in Another Country',
    prompt:
      'In today\'s globalised world, an increasing number of people choose to live and work in a country other than the one in which they were born.\n\nDo the advantages of living and working abroad outweigh the disadvantages?\n\nGive reasons for your answer and include any relevant examples from your own knowledge or experience.\n\nWrite at least 250 words.',
    time: 40,
    minWords: 250,
    criteria: [
      'Task Response',
      'Coherence & Cohesion',
      'Lexical Resource',
      'Grammatical Range',
    ],
    tips: [
      'Answer the question directly — state in the introduction and conclusion whether you believe advantages outweigh disadvantages, not merely that "both exist".',
      'Personalise your advantages and disadvantages with realistic examples: career advancement, cultural enrichment, language barriers, homesickness, legal hurdles.',
      'Dedicate one full paragraph to advantages and another to disadvantages, even if you ultimately favour one side — this shows balanced discussion.',
      'Use discourse markers to contrast ideas clearly: "Despite these benefits, however,…", "Whilst living abroad broadens one\'s perspective, it can also…".',
    ],
    sampleOutline:
      'Introduction: Note the trend of international migration for work and state that overall the advantages outweigh the disadvantages. Body 1 (Advantages): Improved career prospects and higher salaries; exposure to new cultures and languages enhances personal development; international experience is highly valued by future employers globally. Body 2 (Disadvantages): Social isolation and distance from family can cause mental health challenges; navigating foreign bureaucracy, legal systems, and language barriers can be stressful; cultural adjustment takes time and may affect productivity initially. Body 3 (Resolution): These drawbacks, while real, are generally temporary and manageable with preparation, whereas the long-term professional and personal gains are lasting. Conclusion: Living abroad is broadly beneficial, especially for younger adults willing to invest effort in adaptation.',
  },
  {
    id: 10,
    task: 'Task 2',
    type: 'Opinion Essay',
    difficulty: 'Hard',
    title: 'Is Space Exploration a Waste of Money?',
    prompt:
      'Space exploration requires enormous financial investment from governments around the world. Many people argue that this money would be better spent addressing urgent problems on Earth, such as poverty, disease, and climate change.\n\nTo what extent do you agree or disagree with this view?\n\nGive reasons for your answer and include any relevant examples from your own knowledge or experience.\n\nWrite at least 250 words.',
    time: 40,
    minWords: 250,
    criteria: [
      'Task Response',
      'Coherence & Cohesion',
      'Lexical Resource',
      'Grammatical Range',
    ],
    tips: [
      'Avoid a simplistic "either/or" framing; a nuanced position — such as "space exploration is justified if properly budgeted alongside Earth-based priorities" — demonstrates higher-level critical thinking.',
      'Cite specific technological spin-offs from space programmes (GPS, medical imaging, water filtration technology) to argue that space investment does benefit life on Earth.',
      'Acknowledge the strongest opposing argument genuinely before rebutting it — simply dismissing the other side as wrong will not impress examiners.',
      'Keep your conclusion consistent with your introduction; if you agreed to a large extent in the introduction, do not switch to disagreement at the end.',
    ],
    sampleOutline:
      'Introduction: Present the debate and state a clear position (e.g., largely disagree — space exploration is not wasteful when placed in proper context). Body 1 (Disagree — direct benefits): Space research has produced technologies now used in healthcare, agriculture, and environmental monitoring; satellite systems are essential for weather forecasting and disaster response, directly saving lives on Earth. Body 2 (Disagree — indirect benefits): The scale of space budgets is often exaggerated; NASA\'s budget is less than 0.5% of the US federal budget — insufficient to solve poverty or climate change even if redirected; public and private investment in space can coexist with social spending. Body 3 (Acknowledge opposing view + rebuttal): Some missions, particularly crewed missions to Mars, have questionable immediate returns; however, long-term planetary sustainability and scientific knowledge justify continued exploration at a measured pace. Conclusion: Restate that space exploration is not a waste, provided governments maintain balanced investment and ensure research findings are shared for the public good.',
  },
]
