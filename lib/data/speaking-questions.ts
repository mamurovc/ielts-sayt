export interface SpeakingQuestion {
  id: number
  part: 1 | 2 | 3
  topic: string
  question: string
  followUps?: string[]
  tips: string
  bandDescriptors: {
    fluency: string
    vocabulary: string
    grammar: string
  }
}

export interface SpeakingTopic {
  id: number
  part: 1 | 2 | 3
  title: string
  difficulty: 'Easy' | 'Medium' | 'Hard'
  time: number
  questions: SpeakingQuestion[]
}

export const speakingTopics: SpeakingTopic[] = [
  // ─────────────────────────────────────────
  // PART 1
  // ─────────────────────────────────────────
  {
    id: 1,
    part: 1,
    title: 'Daily Routine & Habits',
    difficulty: 'Easy',
    time: 5,
    questions: [
      {
        id: 101,
        part: 1,
        topic: 'Daily Routine & Habits',
        question: 'Can you describe what a typical morning looks like for you?',
        followUps: [
          'Do you prefer waking up early or sleeping in? Why?',
          'Has your morning routine changed much over the past few years?',
          'Do you think a fixed routine helps you be more productive?',
          'What is the first thing you do after you wake up?',
        ],
        tips:
          'Avoid listing actions robotically. Use sequencing language such as "First I tend to…", "After that I usually…" and add a brief reason for at least one habit to show depth.',
        bandDescriptors: {
          fluency:
            'Speaks at a natural pace with minimal self-correction, using discourse markers to connect ideas smoothly across several sentences.',
          vocabulary:
            'Uses precise collocations such as "stick to a routine", "hit the ground running", and "carve out time" rather than basic alternatives.',
          grammar:
            'Accurately mixes simple present for habits ("I always brew coffee") with present perfect for recent change ("I\'ve started going for a run lately").',
        },
      },
      {
        id: 102,
        part: 1,
        topic: 'Daily Routine & Habits',
        question: 'How do you usually organise your time during the day?',
        followUps: [
          'Do you use any apps or tools to help you stay organised?',
          'Do you find it easy to keep to a schedule?',
          'What part of your day do you find most difficult to manage?',
        ],
        tips:
          'Go beyond "I make a to-do list." Mention a specific strategy and briefly explain why it works for you — this shows personal engagement and natural elaboration.',
        bandDescriptors: {
          fluency:
            'Maintains a consistent speaking pace and self-corrects naturally without losing the thread of the answer.',
          vocabulary:
            'Deploys topic-specific vocabulary: "time-blocking", "prioritise tasks", "deadline-driven", "multitask" used accurately in context.',
          grammar:
            'Correctly uses modal verbs for habit ("I tend to…", "I would normally…") alongside conditionals ("If I don\'t plan ahead, I end up…").',
        },
      },
      {
        id: 103,
        part: 1,
        topic: 'Daily Routine & Habits',
        question: 'What do you like to do in your free time?',
        followUps: [
          'Has this hobby always interested you, or is it something you took up recently?',
          'Do you prefer spending free time alone or with others?',
          'Do you think people today have enough free time? Why or why not?',
          'Would you like to spend your free time differently? How?',
        ],
        tips:
          'Choose one hobby and explore it in detail rather than listing many. Explain how it makes you feel and what you get out of it — examiners reward depth over breadth.',
        bandDescriptors: {
          fluency:
            'Responds immediately and elaborates without prompting, demonstrating ease with the topic and coherent idea development.',
          vocabulary:
            'Uses expressive language: "unwind", "recharge my batteries", "lose track of time", "immerse myself in" to describe leisure activities.',
          grammar:
            'Accurately uses gerunds ("I enjoy reading") and infinitives ("I love to explore") alongside present simple and present continuous for ongoing hobbies.',
        },
      },
      {
        id: 104,
        part: 1,
        topic: 'Daily Routine & Habits',
        question: 'How many hours of sleep do you usually get, and do you think that is enough?',
        followUps: [
          'Do you have any particular habits that help you fall asleep?',
          'Have you ever had problems sleeping? What caused them?',
          'Do you think sleep habits differ between generations?',
        ],
        tips:
          'Give a direct answer first, then justify it. Relating your sleep pattern to its effect on your daily performance shows logical reasoning — a marker of Band 7+ answers.',
        bandDescriptors: {
          fluency:
            'Speaks without significant pausing; when hedging, uses fluency fillers such as "I suppose" or "It depends, really" rather than silence.',
          vocabulary:
            'Incorporates relevant phrases like "sleep-deprived", "well-rested", "disrupt my sleep cycle", and "oversleep" naturally in the response.',
          grammar:
            'Uses comparative structures accurately ("I feel far more alert when I sleep eight hours than when I get six") and hypothetical frames ("If I don\'t get enough sleep, I find it hard to…").',
        },
      },
    ],
  },
  {
    id: 2,
    part: 1,
    title: 'Food & Cooking',
    difficulty: 'Easy',
    time: 5,
    questions: [
      {
        id: 201,
        part: 1,
        topic: 'Food & Cooking',
        question: 'What is your favourite type of food, and why do you enjoy it so much?',
        followUps: [
          'Has your taste in food changed as you have gotten older?',
          'Are there any foods you used to dislike but now enjoy?',
          'Do you prefer eating at home or at a restaurant?',
          'Is food an important part of your culture?',
        ],
        tips:
          'Paint a sensory picture — mention flavours, textures, or aromas. This demonstrates descriptive vocabulary and gives the examiner a vivid, memorable answer.',
        bandDescriptors: {
          fluency:
            'Elaborates naturally, adding personal anecdotes or sensory details without being prompted.',
          vocabulary:
            'Uses food-specific adjectives: "aromatic", "hearty", "tangy", "succulent", "mouthwatering" in an accurate and varied way.',
          grammar:
            'Correctly uses reason clauses ("I enjoy it because…", "The reason I love it is that…") and comparatives to contrast food types.',
        },
      },
      {
        id: 202,
        part: 1,
        topic: 'Food & Cooking',
        question: 'Do you enjoy cooking? How often do you cook at home?',
        followUps: [
          'Did you learn to cook from family, or did you teach yourself?',
          'What is a dish you feel confident cooking?',
          'Do you think cooking is an important life skill? Why?',
          'Would you like to improve your cooking skills in any particular area?',
        ],
        tips:
          'If you do not cook often, acknowledge it and explain honestly — you can still demonstrate rich language by describing what you would like to learn or why cooking appeals to you in theory.',
        bandDescriptors: {
          fluency:
            'Moves fluidly between answering both parts of the question (enjoyment and frequency) without awkward transitions.',
          vocabulary:
            'Accurately uses culinary vocabulary: "sauté", "simmer", "from scratch", "recipe", "experiment with flavours", and "follow a recipe" in context.',
          grammar:
            'Demonstrates control of present simple for habit and present perfect for experience ("I\'ve tried making pasta a few times but I\'ve never mastered the technique").',
        },
      },
      {
        id: 203,
        part: 1,
        topic: 'Food & Cooking',
        question: 'How often do you eat out at restaurants, and what kind of restaurants do you prefer?',
        followUps: [
          'Do you usually eat alone or with others when you dine out?',
          'How important is the ambience of a restaurant compared to the food?',
          'Have you ever had a particularly memorable meal at a restaurant?',
        ],
        tips:
          'Structure your answer: frequency first, then type of restaurant, then briefly why. This shows organisational ability and prevents you from rambling.',
        bandDescriptors: {
          fluency:
            'Uses a range of discourse markers ("On the whole…", "Having said that…") to create a well-structured, flowing response.',
          vocabulary:
            'Deploys specific terms: "ambience", "cuisine", "à la carte", "casual dining", "a hidden gem", "go-to spot" without hesitation.',
          grammar:
            'Accurately combines frequency adverbs with present tense ("I rarely eat out more than twice a week") and uses relative clauses to add detail ("The kind of restaurant I prefer is one that…").',
        },
      },
      {
        id: 204,
        part: 1,
        topic: 'Food & Cooking',
        question: 'Have you ever tried following a special diet, such as vegetarian or low-carb? What was it like?',
        followUps: [
          'Do you think people in your country are becoming more health-conscious about food?',
          'How much does price influence what you eat?',
          'Do you read nutritional labels when you shop for food?',
        ],
        tips:
          'A personal experience of success or failure with a diet gives you a natural narrative structure. Reflect on what you learned — this shows critical thinking rather than just reporting facts.',
        bandDescriptors: {
          fluency:
            'Narrates the experience in a coherent sequence using appropriate past tenses, without notable hesitation.',
          vocabulary:
            'Accurately uses health and diet vocabulary: "calorie intake", "plant-based", "nutritionally balanced", "processed food", "dietary restrictions".',
          grammar:
            'Correctly uses past simple and past continuous to narrate ("I was trying to cut out sugar, so I started…") alongside reporting structures ("I found that…").',
        },
      },
    ],
  },
  {
    id: 3,
    part: 1,
    title: 'Technology & Gadgets',
    difficulty: 'Medium',
    time: 5,
    questions: [
      {
        id: 301,
        part: 1,
        topic: 'Technology & Gadgets',
        question: 'How much time do you spend on your smartphone each day, and what do you mainly use it for?',
        followUps: [
          'Do you think you use your smartphone too much? Why or why not?',
          'Have smartphones changed the way you socialise with friends and family?',
          'Is there a feature on your phone that you find particularly useful?',
          'How do you feel when you forget your phone at home?',
        ],
        tips:
          'Quantify your usage and then qualify it — explain whether you see that amount as reasonable or excessive and why. This shows the ability to evaluate, not just describe.',
        bandDescriptors: {
          fluency:
            'Shifts smoothly between describing and evaluating, maintaining pace throughout a multi-sentence response.',
          vocabulary:
            'Uses technology collocations: "screen time", "digital detox", "stay connected", "scroll through feeds", "notification overload" precisely.',
          grammar:
            'Accurately uses gerunds as subjects ("Constantly checking my phone has become a habit") and complex sentences with subordinate clauses.',
        },
      },
      {
        id: 302,
        part: 1,
        topic: 'Technology & Gadgets',
        question: 'Which social media platforms do you use, and how do they fit into your daily life?',
        followUps: [
          'Do you think social media has had a positive or negative effect on your life overall?',
          'Are there any platforms you have stopped using? Why?',
          'How do you decide what to share and what to keep private online?',
          'Have you ever taken a break from social media?',
        ],
        tips:
          'Avoid just naming platforms. Explain the role each plays (e.g., professional networking vs. keeping up with friends) — this demonstrates analytical thinking and topic-specific vocabulary.',
        bandDescriptors: {
          fluency:
            'Answers naturally without relying on filler words; self-corrections are minimal and do not interrupt the flow.',
          vocabulary:
            'Accurately uses "curate content", "algorithm", "digital footprint", "online presence", "viral content" in context.',
          grammar:
            'Demonstrates range through passive voice ("My feed is dominated by…"), modal verbs ("I tend to avoid platforms where privacy isn\'t guaranteed"), and cleft sentences.',
        },
      },
      {
        id: 303,
        part: 1,
        topic: 'Technology & Gadgets',
        question: 'Do you prefer shopping online or in physical stores? Can you explain why?',
        followUps: [
          'Have you ever had a bad experience shopping online?',
          'Do you think online shopping will eventually replace high-street shops?',
          'What factors are most important to you when making a purchase?',
        ],
        tips:
          'Make a clear comparison using linking words like "whereas" and "on the other hand." Examiners reward structured arguments, not just expressing a preference.',
        bandDescriptors: {
          fluency:
            'Develops a comparative argument fluently, transitioning between advantages and disadvantages without losing coherence.',
          vocabulary:
            'Uses commerce-related vocabulary: "consumer behaviour", "impulse purchase", "brick-and-mortar", "seamless checkout", "return policy" accurately.',
          grammar:
            'Correctly employs comparative and superlative structures, as well as conditional sentences ("If I need something urgently, I\'d rather go to a shop").',
        },
      },
      {
        id: 304,
        part: 1,
        topic: 'Technology & Gadgets',
        question: 'Are you the kind of person who adopts new technology quickly, or do you prefer to wait and see?',
        followUps: [
          'Can you give an example of a new technology you were quick to try?',
          'Have you ever regretted adopting a piece of technology early?',
          'Do you think it is important to keep up with technological change?',
        ],
        tips:
          'Identify yourself clearly as an early adopter or late adopter, then support that with a specific example. Concrete examples always lift a Part 1 answer above a generic response.',
        bandDescriptors: {
          fluency:
            'Maintains natural rhythm while recalling and describing a specific example, without long pauses.',
          vocabulary:
            'Uses nuanced expressions: "early adopter", "tech-savvy", "cutting-edge", "steep learning curve", "bleeding-edge technology" without sounding rehearsed.',
          grammar:
            'Accurately uses past simple for the example, present perfect for relevance to now, and present simple for general opinion, demonstrating tense range.',
        },
      },
    ],
  },
  {
    id: 4,
    part: 1,
    title: 'Work & Career',
    difficulty: 'Medium',
    time: 5,
    questions: [
      {
        id: 401,
        part: 1,
        topic: 'Work & Career',
        question: 'Can you tell me about your current job or field of study?',
        followUps: [
          'What do you enjoy most about your work or studies?',
          'What are the most challenging aspects of what you do?',
          'Would you recommend your career path to others?',
          'How did you end up in this field?',
        ],
        tips:
          'Assume the examiner knows nothing about your field. A brief, clear explanation followed by a personal reflection on what you enjoy is far more engaging than a lengthy description of duties.',
        bandDescriptors: {
          fluency:
            'Speaks confidently about a familiar topic, using extended turns with logical sequencing and minimal filler.',
          vocabulary:
            'Uses field-specific and general work vocabulary: "specialise in", "day-to-day responsibilities", "collaborative environment", "cross-functional team".',
          grammar:
            'Accurately uses present simple for routine and present perfect for experience ("I\'ve been working in this field for three years now").',
        },
      },
      {
        id: 402,
        part: 1,
        topic: 'Work & Career',
        question: 'What kind of career do you hope to have in the future?',
        followUps: [
          'Are you taking any steps now to work towards that goal?',
          'Who or what has influenced your career ambitions?',
          'Do you think job security or job satisfaction is more important?',
          'How do you imagine your working life will differ from your parents\'?',
        ],
        tips:
          'Use future forms accurately: "I am hoping to…", "I plan to…", "I would eventually like to…". Varying future structures shows grammatical range and scores higher than repeating "I will…" throughout.',
        bandDescriptors: {
          fluency:
            'Projects enthusiasm and speaks at a natural pace even when discussing hypothetical or aspirational topics.',
          vocabulary:
            'Employs career-related language precisely: "climb the career ladder", "entrepreneurial mindset", "niche expertise", "long-term prospects".',
          grammar:
            'Demonstrates command of future forms (will, going to, present continuous for planned future) and conditionals ("If I manage to finish my postgraduate degree, I\'d like to…").',
        },
      },
      {
        id: 403,
        part: 1,
        topic: 'Work & Career',
        question: 'How do you manage the balance between work or study and your personal life?',
        followUps: [
          'Do you feel that you have a healthy work-life balance at the moment?',
          'What do you do to switch off from work or study pressures?',
          'Do you think employers have a responsibility to help employees achieve work-life balance?',
        ],
        tips:
          'Be honest rather than giving the "perfect" answer. Acknowledging difficulty and explaining how you cope shows critical self-awareness, which examiners value at Band 7+.',
        bandDescriptors: {
          fluency:
            'Moves fluidly between describing current situation and reflecting on it, without losing the thread of the answer.',
          vocabulary:
            'Uses idiomatic and precise language: "draw a clear boundary", "burnout", "decompress", "juggle responsibilities", "time off in lieu".',
          grammar:
            'Accurately uses present perfect continuous ("I\'ve been trying to set clearer boundaries lately") and contrast connectors ("Even though I enjoy my work, I recognise that…").',
        },
      },
      {
        id: 404,
        part: 1,
        topic: 'Work & Career',
        question: 'If you could have any job in the world without worrying about salary or qualifications, what would you choose?',
        followUps: [
          'What qualities do you think would make you good at that job?',
          'Do you think passion for a job is more important than financial reward?',
          'Is there a job you would absolutely never want to do?',
        ],
        tips:
          'This is an invitation to be imaginative. The examiner is assessing language, not your career choices, so pick something interesting and use it to showcase a range of grammar and vocabulary.',
        bandDescriptors: {
          fluency:
            'Speaks spontaneously and confidently about an imaginative scenario, maintaining engagement and pace.',
          vocabulary:
            'Uses aspirational and descriptive vocabulary: "fulfilling", "vocation", "make a tangible difference", "creatively stimulating", "once-in-a-lifetime experience".',
          grammar:
            'Correctly uses the second conditional ("If I could choose freely, I would…") and supporting modal structures throughout a multi-sentence response.',
        },
      },
    ],
  },

  // ─────────────────────────────────────────
  // PART 2
  // ─────────────────────────────────────────
  {
    id: 5,
    part: 2,
    title: 'Describe a skill you would like to learn',
    difficulty: 'Medium',
    time: 4,
    questions: [
      {
        id: 501,
        part: 2,
        topic: 'Describe a skill you would like to learn',
        question:
          'Describe a skill you would like to learn.\nYou should say:\n- what the skill is\n- how you would go about learning it\n- why you have not learned it yet\nAnd explain how learning this skill would change your life.',
        tips:
          'Use your one-minute preparation time to decide on three concrete points for each bullet. Aim for 1.5–2 minutes of continuous speech. Finish by clearly addressing the "And explain…" prompt, as many candidates rush this final part.',
        bandDescriptors: {
          fluency:
            'Sustains a monologue for the full time with minimal prompting, using a range of discourse markers ("To begin with…", "What really appeals to me about this is…", "All in all…").',
          vocabulary:
            'Uses skill- and aspiration-related vocabulary: "master a craft", "steep learning curve", "self-taught", "hands-on practice", "incremental progress" accurately.',
          grammar:
            'Demonstrates wide grammatical range: past tenses to explain background, future forms for plans, conditionals ("Once I learn this, I\'ll be able to…"), and relative clauses for detail.',
        },
      },
      {
        id: 502,
        part: 2,
        topic: 'Describe a skill you would like to learn',
        question: 'Why do people often struggle to find the time or motivation to learn new skills as adults?',
        followUps: [
          'Do you think adults learn differently from children?',
          'Should governments invest in adult education programmes?',
        ],
        tips:
          'Transition from Part 2 naturally by linking your personal cue card example to this broader question. This shows sophistication and the ability to generalise from individual experience.',
        bandDescriptors: {
          fluency:
            'Moves from personal to general perspective smoothly, maintaining coherent argumentation.',
          vocabulary:
            'Uses abstract and academic vocabulary: "competing priorities", "motivational barriers", "intrinsic motivation", "cognitive load".',
          grammar:
            'Accurately uses passive constructions ("Adults are often discouraged by…") and noun clauses ("The fact that most adults have full-time jobs means…").',
        },
      },
      {
        id: 503,
        part: 2,
        topic: 'Describe a skill you would like to learn',
        question: 'How has technology changed the way people learn new skills?',
        followUps: [
          'Are online learning platforms replacing traditional classrooms?',
          'What are the disadvantages of self-directed online learning?',
        ],
        tips:
          'Balance positive and negative aspects of technology in learning. One-sided answers rarely reach Band 7 in Part 3 because they suggest an inability to consider multiple perspectives.',
        bandDescriptors: {
          fluency:
            'Develops a balanced argument at a consistent pace without over-relying on pause fillers.',
          vocabulary:
            'Uses digital learning vocabulary: "e-learning platform", "gamification", "bite-sized content", "asynchronous learning", "peer-to-peer feedback".',
          grammar:
            'Correctly employs present perfect to discuss recent changes ("Technology has transformed the way…") and present perfect continuous for ongoing trends.',
        },
      },
      {
        id: 504,
        part: 2,
        topic: 'Describe a skill you would like to learn',
        question: 'Which skills do you think will be most valuable for people to have in the next twenty years?',
        followUps: [
          'Will traditional academic qualifications remain as important as they are today?',
          'How should schools adapt their curricula to prepare students for the future?',
        ],
        tips:
          'Make a prediction and justify it with reasoning rather than just listing skills. Examiners are looking for the ability to argue a position, not recall facts.',
        bandDescriptors: {
          fluency:
            'Speculates confidently using appropriate hedging language ("I would argue…", "It seems likely that…") without excessive hesitation.',
          vocabulary:
            'Deploys forward-looking vocabulary: "adaptability", "digital literacy", "critical thinking", "AI-proof skills", "lifelong learner".',
          grammar:
            'Accurately uses future modals ("will", "is likely to", "may well") and passive constructions for predictions ("Routine jobs are expected to be automated…").',
        },
      },
    ],
  },
  {
    id: 6,
    part: 2,
    title: 'Describe a time you helped someone',
    difficulty: 'Easy',
    time: 4,
    questions: [
      {
        id: 601,
        part: 2,
        topic: 'Describe a time you helped someone',
        question:
          'Describe a time when you helped someone.\nYou should say:\n- who you helped and what the situation was\n- what you did to help them\n- how the person reacted to your help\nAnd explain how you felt about helping them.',
        tips:
          'Choose a specific, genuine event rather than a vague or idealised one. Concrete details — names, places, emotions — make the narrative vivid and easier to sustain for two minutes without hesitation.',
        bandDescriptors: {
          fluency:
            'Narrates the event chronologically with ease, using sequencing phrases ("Initially…", "At that point…", "Once it was all sorted…") without lengthy pauses.',
          vocabulary:
            'Uses narrative and emotional vocabulary: "lend a hand", "turn to someone", "go out of my way", "rewarding experience", "take a weight off someone\'s shoulders".',
          grammar:
            'Maintains consistent past tense narration, using past simple, past continuous, and past perfect accurately to sequence events ("By the time I arrived, she had already tried calling…").',
        },
      },
      {
        id: 602,
        part: 2,
        topic: 'Describe a time you helped someone',
        question: 'Do people in your country generally help strangers, or are they more likely to help people they know?',
        followUps: [
          'Has the sense of community in your country changed in recent decades?',
          'Do you think younger generations are as willing to help others as older ones?',
        ],
        tips:
          'Ground your generalisation in a specific cultural or social observation rather than just saying "yes" or "no." This shows the depth of thinking expected at Band 7.',
        bandDescriptors: {
          fluency:
            'Transitions from personal narrative to cultural commentary smoothly, maintaining engagement.',
          vocabulary:
            'Uses sociological vocabulary: "collective responsibility", "sense of community", "individualistic society", "social cohesion", "neighbourly spirit".',
          grammar:
            'Correctly contrasts past and present using present perfect and past simple, and uses generalising structures ("People tend to…", "There is a general tendency to…").',
        },
      },
      {
        id: 603,
        part: 2,
        topic: 'Describe a time you helped someone',
        question: 'Why do you think some people are reluctant to ask for help even when they need it?',
        followUps: [
          'Is there a stigma attached to asking for help in your culture?',
          'What can individuals do to make others feel more comfortable seeking help?',
        ],
        tips:
          'Explore psychological, cultural, and social reasons rather than just one angle. Covering multiple perspectives is a hallmark of Band 7+ Part 3 answers.',
        bandDescriptors: {
          fluency:
            'Explores multiple reasons cohesively, using listing and exemplifying language without repetition.',
          vocabulary:
            'Accurately uses psychological and social vocabulary: "pride", "perceived weakness", "cultural stigma", "self-reliance", "vulnerability".',
          grammar:
            'Uses modal verbs for speculation ("They might feel embarrassed…"), noun phrases as subjects ("The fear of being judged often prevents people from…"), and complex sentences.',
        },
      },
      {
        id: 604,
        part: 2,
        topic: 'Describe a time you helped someone',
        question: 'How important is volunteering and community service in modern society?',
        followUps: [
          'Should volunteering be made compulsory as part of school education?',
          'What motivates people to volunteer their time without financial reward?',
        ],
        tips:
          'Take a clear position and defend it with specific reasoning. Hedging too much ("maybe it could be somewhat important") signals uncertainty and lowers your score.',
        bandDescriptors: {
          fluency:
            'Maintains a confident, measured pace while developing an argument with supporting points and examples.',
          vocabulary:
            'Uses civic vocabulary accurately: "philanthropic", "social capital", "grassroots initiative", "charity sector", "unpaid contribution".',
          grammar:
            'Accurately uses gerunds ("Volunteering builds empathy"), passives ("Communities are strengthened by…"), and conditionals for argument ("If people volunteer more, society as a whole would…").',
        },
      },
    ],
  },
  {
    id: 7,
    part: 2,
    title: 'Describe an interesting place you have visited',
    difficulty: 'Easy',
    time: 4,
    questions: [
      {
        id: 701,
        part: 2,
        topic: 'Describe an interesting place you have visited',
        question:
          'Describe an interesting place you have visited.\nYou should say:\n- where the place is and how you got there\n- what you did or saw there\n- who you went with\nAnd explain why the place made such an impression on you.',
        tips:
          'Engage all the senses in your description — what you saw, heard, smelled, or felt. Sensory language makes a monologue vivid and demonstrates descriptive vocabulary beyond simple adjectives.',
        bandDescriptors: {
          fluency:
            'Sustains a vivid, detailed monologue for the full task time, moving naturally between describing the setting, activities, and personal reaction.',
          vocabulary:
            'Uses descriptive and travel-related vocabulary: "breathtaking scenery", "bustling market", "off the beaten track", "awe-inspiring", "left a lasting impression".',
          grammar:
            'Accurately combines past tenses with descriptive present ("The view from the top is simply stunning") and uses relative clauses to add richness ("The temple, which dates back to the 12th century, was unlike anything I had seen").',
        },
      },
      {
        id: 702,
        part: 2,
        topic: 'Describe an interesting place you have visited',
        question: 'Why do people travel to different places, and what do they hope to gain from the experience?',
        followUps: [
          'Do you think tourism always has a positive impact on local communities?',
          'How has the rise of budget airlines changed the way people travel?',
        ],
        tips:
          'Cover at least two or three different motivations (leisure, culture, personal growth) and evaluate them rather than simply listing them.',
        bandDescriptors: {
          fluency:
            'Moves between different motivations fluidly, using discourse markers to signal shifts ("Beyond simple relaxation, many people travel because…").',
          vocabulary:
            'Uses motivation and travel vocabulary: "broaden one\'s horizons", "cultural immersion", "escapism", "wanderlust", "experiential travel".',
          grammar:
            'Employs gerunds as subjects ("Travelling abroad exposes people to…"), infinitives of purpose ("People visit new places to gain…"), and complex noun phrases.',
        },
      },
      {
        id: 703,
        part: 2,
        topic: 'Describe an interesting place you have visited',
        question: 'Is it better to explore your own country before travelling abroad? Why do you think that?',
        followUps: [
          'Do you feel young people today appreciate their own cultural heritage enough?',
          'Should governments do more to promote domestic tourism?',
        ],
        tips:
          'Present both sides briefly before giving your own position. This acknowledges complexity and demonstrates the ability to weigh arguments — a key Band 7+ skill.',
        bandDescriptors: {
          fluency:
            'Develops a two-sided argument before reaching a clear personal conclusion, maintaining coherence throughout.',
          vocabulary:
            'Uses evaluative vocabulary: "cultural heritage", "national identity", "domestic tourism", "underrated destination", "patriotic pride".',
          grammar:
            'Correctly uses concession structures ("While travelling abroad has obvious appeal, there is a strong argument for…") and a range of sentence structures.',
        },
      },
      {
        id: 704,
        part: 2,
        topic: 'Describe an interesting place you have visited',
        question: 'How do you think tourism will change in the next twenty to thirty years?',
        followUps: [
          'Will virtual reality ever replace the experience of physically visiting a place?',
          'How should the travel industry address its environmental impact?',
        ],
        tips:
          'Use hedged future language rather than stating everything as certain. Phrases like "It seems likely that…" or "There is a growing possibility that…" sound more natural and sophisticated.',
        bandDescriptors: {
          fluency:
            'Speculates confidently, using a variety of future structures without over-relying on a single form.',
          vocabulary:
            'Uses futuristic and environmental vocabulary: "sustainable tourism", "carbon footprint", "immersive technology", "mass tourism", "eco-conscious traveller".',
          grammar:
            'Accurately uses future modals ("will likely", "may", "is expected to"), passive predictions ("Traditional tourism is predicted to decline as…"), and conditional sentences.',
        },
      },
    ],
  },
  {
    id: 8,
    part: 2,
    title: 'Describe a book or film that had a significant impact on you',
    difficulty: 'Medium',
    time: 4,
    questions: [
      {
        id: 801,
        part: 2,
        topic: 'Describe a book or film that had a significant impact on you',
        question:
          'Describe a book or film that had a significant impact on you.\nYou should say:\n- what the book or film is and what it is about\n- when and how you came across it\n- what specifically affected you most about it\nAnd explain in what way it changed your thinking or behaviour.',
        tips:
          'The final prompt — how it changed your thinking — is where most marks are gained in Part 2. Spend at least 30 seconds on a genuine, reflective answer here rather than rushing back to summarising the plot.',
        bandDescriptors: {
          fluency:
            'Balances plot summary with personal reflection fluently, without letting either section dominate at the expense of the other.',
          vocabulary:
            'Uses literary and cinematic vocabulary: "thought-provoking", "character development", "underlying theme", "resonate with", "paradigm shift", "narrative arc".',
          grammar:
            'Accurately uses past simple for events, past perfect for background ("I had always thought that… but this film made me realise…"), and present perfect for lasting impact.',
        },
      },
      {
        id: 802,
        part: 2,
        topic: 'Describe a book or film that had a significant impact on you',
        question: 'In what ways can literature and film influence society\'s attitudes and values?',
        followUps: [
          'Are there any books or films you think should not be shown to young people?',
          'Do you think fiction or non-fiction has a greater impact on readers?',
        ],
        tips:
          'Use specific examples of cultural or social movements that were influenced by literature or film to ground your argument in evidence rather than vague generalisations.',
        bandDescriptors: {
          fluency:
            'Develops a complex argument fluently, using examples and analogies to support abstract claims.',
          vocabulary:
            'Deploys cultural and sociological terms: "cultural narrative", "shift in public consciousness", "propaganda", "social critique", "ideological influence".',
          grammar:
            'Accurately uses passive voice ("Attitudes towards race have been shaped by…"), complex conditionals, and abstract noun phrases as subjects.',
        },
      },
      {
        id: 803,
        part: 2,
        topic: 'Describe a book or film that had a significant impact on you',
        question: 'Do you think people read fewer books today compared to previous generations? Why?',
        followUps: [
          'Has the rise of streaming services affected reading habits?',
          'What can be done to encourage people to read more?',
        ],
        tips:
          'Acknowledge the complexity of the question — reading has declined in some ways and risen in others (e.g., e-books, online articles). Nuanced answers outperform sweeping generalisations.',
        bandDescriptors: {
          fluency:
            'Expresses a nuanced position without over-hesitating, using fillers appropriately ("It\'s hard to say definitively, but…").',
          vocabulary:
            'Uses media and habit vocabulary: "digital media", "attention span", "bite-sized content", "reading for pleasure", "literary culture".',
          grammar:
            'Uses comparative structures accurately ("People are reading differently now, rather than less"), present perfect for trends, and a variety of complex sentences.',
        },
      },
      {
        id: 804,
        part: 2,
        topic: 'Describe a book or film that had a significant impact on you',
        question: 'Should governments fund the arts, including film and literature? To what extent?',
        followUps: [
          'Does commercial success guarantee that a film or book has cultural value?',
          'How does government funding affect the type of art that gets produced?',
        ],
        tips:
          'Introduce the economic and cultural arguments clearly. Use "on the one hand / on the other hand" to show balance, but make sure you arrive at a clear personal view by the end.',
        bandDescriptors: {
          fluency:
            'Sustains a structured argument at a measured pace, signalling each new point clearly.',
          vocabulary:
            'Accurately uses arts and policy vocabulary: "public subsidy", "cultural output", "commercial viability", "creative industries", "arts funding".',
          grammar:
            'Correctly uses mixed conditionals ("If the government had not funded…, we would never have seen…"), passives ("Films are often produced with the intent to…"), and complex subordination.',
        },
      },
    ],
  },

  // ─────────────────────────────────────────
  // PART 3
  // ─────────────────────────────────────────
  {
    id: 9,
    part: 3,
    title: 'Education & Learning',
    difficulty: 'Hard',
    time: 5,
    questions: [
      {
        id: 901,
        part: 3,
        topic: 'Education & Learning',
        question: 'How have teaching methods changed in schools over the past few decades, and are these changes positive?',
        followUps: [
          'Do you think traditional, teacher-centred classrooms still have a place in modern education?',
          'Should students have more say in what and how they learn?',
          'How do different teaching styles affect student motivation?',
        ],
        tips:
          'Use contrasting language to compare old and new methods ("Whereas teachers once relied exclusively on…, today\'s educators tend to…"). This creates a structured, evaluative response that examiners expect in Part 3.',
        bandDescriptors: {
          fluency:
            'Develops a comparative argument over several turns without hesitation, using discourse markers to guide the listener through the response.',
          vocabulary:
            'Uses education vocabulary precisely: "student-centred learning", "rote memorisation", "collaborative pedagogy", "formative assessment", "flipped classroom".',
          grammar:
            'Accurately uses present perfect to frame historical change, passive constructions ("Students are encouraged to…"), and concession clauses ("Even though traditional methods have been criticised, they still…").',
        },
      },
      {
        id: 902,
        part: 3,
        topic: 'Education & Learning',
        question: 'To what extent should technology be integrated into classroom learning?',
        followUps: [
          'What are the risks of students relying too heavily on technology for learning?',
          'Should schools teach digital literacy as a core subject?',
          'How can teachers ensure technology enhances rather than distracts from learning?',
        ],
        tips:
          'Avoid a blanket "pro" or "con" position. The most sophisticated answers set conditions: "Technology is beneficial when it is used purposefully, but detrimental when it replaces critical thinking."',
        bandDescriptors: {
          fluency:
            'Argues a conditional position fluently, avoiding over-generalisation while maintaining a clear line of reasoning.',
          vocabulary:
            'Uses nuanced academic vocabulary: "pedagogical tool", "digital dependency", "blended learning", "critical digital literacy", "screen fatigue".',
          grammar:
            'Accurately uses conditional sentences with a range of forms, complex noun phrases, and passive structures ("Screen time in classrooms has been linked to…").',
        },
      },
      {
        id: 903,
        part: 3,
        topic: 'Education & Learning',
        question: 'Is university education still worth the cost for young people today?',
        followUps: [
          'Are vocational qualifications becoming more respected compared to academic degrees?',
          'Should university attendance be free for all students?',
          'How does a university degree affect an individual\'s life beyond their career?',
        ],
        tips:
          'This is a controversial question — acknowledge both sides. Use hedging language to avoid sounding dogmatic ("It could be argued that…", "The evidence seems to suggest that…").',
        bandDescriptors: {
          fluency:
            'Presents a nuanced, balanced view with ease, showing confidence in discussing abstract financial and societal trade-offs.',
          vocabulary:
            'Uses higher education and economics vocabulary: "graduate premium", "student debt", "return on investment", "vocational pathway", "intellectual development".',
          grammar:
            'Correctly employs modal verbs for hedging, comparative structures, and complex subordination to build a multi-layered argument.',
        },
      },
      {
        id: 904,
        part: 3,
        topic: 'Education & Learning',
        question: 'How important is lifelong learning in today\'s rapidly changing world?',
        followUps: [
          'What are the main barriers that prevent adults from continuing to learn?',
          'Who bears the primary responsibility for adult learning — the individual, employers, or the state?',
          'How might attitudes towards learning need to change in the coming decades?',
        ],
        tips:
          'Use the concept of the knowledge economy and automation to build your argument. Relating your answer to broader social forces shows abstract thinking — a key marker at Band 7.',
        bandDescriptors: {
          fluency:
            'Discusses abstract concepts fluidly, using a range of linking devices to build a coherent, extended argument.',
          vocabulary:
            'Uses contemporary and abstract vocabulary: "knowledge economy", "upskilling", "reskilling", "labour market", "intellectual agility", "career reinvention".',
          grammar:
            'Accurately uses gerunds ("Continuing to learn throughout one\'s career has become…"), passive voice, and a variety of complex sentence types.',
        },
      },
      {
        id: 905,
        part: 3,
        topic: 'Education & Learning',
        question: 'Do you think exams are the most effective way to assess a student\'s ability and knowledge?',
        followUps: [
          'What alternative forms of assessment could be used instead of, or alongside, exams?',
          'How does exam pressure affect students\' mental health?',
          'Should students be assessed on collaboration and social skills as well as academic knowledge?',
        ],
        tips:
          'Compare exam-based assessment to alternatives (projects, portfolios, continuous assessment) and weigh the merits of each. This structured comparison is what distinguishes a Band 7 response from a Band 6.',
        bandDescriptors: {
          fluency:
            'Compares and evaluates assessment methods fluently, without over-relying on simple listing.',
          vocabulary:
            'Uses assessment-specific vocabulary: "high-stakes testing", "standardised assessment", "portfolio-based evaluation", "holistic grading", "exam anxiety".',
          grammar:
            'Accurately uses passive structures ("Students are judged solely on…"), conditional sentences, and complex relative clauses.',
        },
      },
      {
        id: 906,
        part: 3,
        topic: 'Education & Learning',
        question: 'In what ways does the education system in your country need to change to meet the demands of the 21st century?',
        followUps: [
          'Which subjects do you think schools should prioritise in the future?',
          'Should creativity be given as much weight as academic performance in schools?',
          'How can education systems better address inequality between students?',
        ],
        tips:
          'Show awareness of systemic issues rather than focusing only on curriculum. Mentioning inequality, teacher training, or funding demonstrates a sophisticated understanding of how education systems work.',
        bandDescriptors: {
          fluency:
            'Speaks authoritatively about complex systemic issues, maintaining coherence across a long, multi-point response.',
          vocabulary:
            'Deploys policy and education vocabulary: "curriculum reform", "equity in education", "STEM focus", "soft skills", "systemic inequality", "teacher training".',
          grammar:
            'Uses a range of structures: passive voice for systemic description, modals for recommendation ("Schools should arguably…"), and complex noun clauses.',
        },
      },
    ],
  },
  {
    id: 10,
    part: 3,
    title: 'Environment & Sustainability',
    difficulty: 'Hard',
    time: 5,
    questions: [
      {
        id: 1001,
        part: 3,
        topic: 'Environment & Sustainability',
        question: 'Who bears the greatest responsibility for addressing climate change — governments, corporations, or individuals?',
        followUps: [
          'Do you think individual lifestyle changes can make a meaningful difference to the environment?',
          'Should companies that cause environmental damage face heavier penalties?',
          'How can international cooperation on climate change be improved?',
        ],
        tips:
          'Allocate responsibility across all three groups rather than placing it entirely on one. This shows you can think systemically — a characteristic of high-band Part 3 responses.',
        bandDescriptors: {
          fluency:
            'Discusses abstract responsibility across multiple actors fluently, using logical sequencing and discourse markers.',
          vocabulary:
            'Uses environmental and political vocabulary precisely: "carbon emissions", "regulatory framework", "corporate accountability", "net-zero target", "systemic change".',
          grammar:
            'Accurately uses passive voice ("Legislation must be enforced to ensure…"), complex subordinate clauses, and modal verbs for obligation and recommendation.',
        },
      },
      {
        id: 1002,
        part: 3,
        topic: 'Environment & Sustainability',
        question: 'To what extent do you think economic development and environmental protection can coexist?',
        followUps: [
          'Should developing nations be held to the same environmental standards as wealthy ones?',
          'How can governments incentivise businesses to adopt greener practices?',
          'Is economic growth inevitably harmful to the environment?',
        ],
        tips:
          'Introduce the concept of sustainable development or the green economy to show wider knowledge. IELTS examiners reward candidates who can connect abstract arguments to real-world frameworks.',
        bandDescriptors: {
          fluency:
            'Explores a nuanced position over an extended turn, maintaining focus without drifting between unrelated points.',
          vocabulary:
            'Uses economics and sustainability vocabulary: "sustainable development", "green economy", "carbon tax", "environmental regulation", "GDP vs. wellbeing".',
          grammar:
            'Correctly uses concession clauses ("Although economic growth often comes at an environmental cost, there are compelling examples of countries that…"), complex conditionals, and comparative structures.',
        },
      },
      {
        id: 1003,
        part: 3,
        topic: 'Environment & Sustainability',
        question: 'How effective do you think international agreements like the Paris Agreement are in tackling environmental issues?',
        followUps: [
          'What happens when a country fails to meet its environmental commitments?',
          'Do you think international bodies have enough power to enforce environmental standards?',
          'How should wealthier nations support poorer countries in transitioning to clean energy?',
        ],
        tips:
          'It is acceptable to be critical of specific agreements while still arguing for international cooperation in principle. This nuance prevents your answer from sounding simplistic or extreme.',
        bandDescriptors: {
          fluency:
            'Evaluates the effectiveness of policy instruments fluently, using evidence-like examples to support claims.',
          vocabulary:
            'Uses geopolitical and environmental vocabulary: "binding commitments", "signatories", "enforcement mechanism", "climate finance", "carbon neutrality".',
          grammar:
            'Accurately uses the present perfect for recent developments ("Countries have pledged to…"), passive structures, and modal verbs for speculation ("Without stronger enforcement, these targets may never be met").',
        },
      },
      {
        id: 1004,
        part: 3,
        topic: 'Environment & Sustainability',
        question: 'Is it fair to expect people to change their consumption habits significantly in order to protect the environment?',
        followUps: [
          'Do you think education about sustainability is sufficient in schools today?',
          'Are eco-friendly products and services accessible to people on lower incomes?',
          'How can governments make sustainable choices the default rather than the exception?',
        ],
        tips:
          'Bring in the issue of social equity — asking low-income individuals to pay more for sustainable products is a different conversation from asking wealthy consumers. This level of analysis signals a Band 7+ mind.',
        bandDescriptors: {
          fluency:
            'Introduces intersecting perspectives (fairness, accessibility, socioeconomic inequality) without losing coherence.',
          vocabulary:
            'Uses sociological and environmental vocabulary: "consumption patterns", "carbon footprint", "eco-anxiety", "sustainable lifestyle", "nudge theory".',
          grammar:
            'Accurately uses gerunds ("Changing ingrained habits requires…"), passive constructions, and complex conditionals to build a multi-faceted argument.',
        },
      },
      {
        id: 1005,
        part: 3,
        topic: 'Environment & Sustainability',
        question: 'How might climate change affect different regions of the world unequally over the coming decades?',
        followUps: [
          'What responsibilities do wealthier, historically high-polluting nations have to nations that are most affected by climate change?',
          'Could climate change lead to increased migration or conflict?',
          'How should societies prepare for the inevitable effects of climate change?',
        ],
        tips:
          'Use geographical and geopolitical examples to ground abstract predictions. This shows you can reason with evidence rather than speaking only in vague generalities.',
        bandDescriptors: {
          fluency:
            'Discusses complex global scenarios fluently, using hedged future language to avoid overconfident claims.',
          vocabulary:
            'Uses geopolitical and climatic vocabulary: "climate refugees", "sea-level rise", "food insecurity", "climate justice", "adaptation strategies".',
          grammar:
            'Correctly uses future modals for prediction, passive voice for describing processes ("Coastal areas are expected to be submerged…"), and complex comparative structures.',
        },
      },
      {
        id: 1006,
        part: 3,
        topic: 'Environment & Sustainability',
        question: 'Do you think renewable energy can realistically replace fossil fuels entirely within this century?',
        followUps: [
          'What are the biggest obstacles to a global transition to renewable energy?',
          'How should governments balance the energy needs of today with long-term environmental goals?',
          'Which renewable energy technologies do you think hold the most promise?',
        ],
        tips:
          'Use hedged speculation ("It seems plausible that… though there are significant hurdles") rather than definitive statements. Acknowledging uncertainty is intellectually honest and shows range.',
        bandDescriptors: {
          fluency:
            'Speculates about a complex, long-term scenario with ease and appropriate hedging, maintaining a measured, authoritative tone.',
          vocabulary:
            'Uses energy and technology vocabulary: "solar capacity", "grid infrastructure", "energy storage", "fossil fuel dependency", "clean energy transition".',
          grammar:
            'Accurately uses future perfect ("By 2100, renewables will have…"), passive voice, and complex conditionals to structure a forward-looking argument.',
        },
      },
    ],
  },
  {
    id: 11,
    part: 3,
    title: 'Social Media & Communication',
    difficulty: 'Hard',
    time: 5,
    questions: [
      {
        id: 1101,
        part: 3,
        topic: 'Social Media & Communication',
        question: 'How has social media changed the nature of personal relationships and communication?',
        followUps: [
          'Do you think online relationships can be as meaningful as face-to-face ones?',
          'Has social media made people more or less isolated?',
          'How do different generations use social media to communicate?',
        ],
        tips:
          'Distinguish between different types of relationships (friendships, romantic, professional, family) as social media affects each differently. This differentiation shows analytical precision.',
        bandDescriptors: {
          fluency:
            'Explores a complex social phenomenon fluently, organising multiple ideas without losing the thread of the argument.',
          vocabulary:
            'Uses communication and social vocabulary: "virtual connection", "superficial engagement", "digital intimacy", "asynchronous communication", "parasocial relationship".',
          grammar:
            'Accurately uses present perfect continuous for ongoing change ("Social media has been reshaping…"), contrast clauses, and complex noun phrases.',
        },
      },
      {
        id: 1102,
        part: 3,
        topic: 'Social Media & Communication',
        question: 'What are the main privacy concerns associated with widespread social media use?',
        followUps: [
          'Should social media companies be held legally responsible for how they use user data?',
          'Do you think most people understand how their data is being used online?',
          'What can individuals do to protect their privacy on social media?',
        ],
        tips:
          'Move from the general (data collection) to the specific (algorithmic targeting, third-party sharing) to show depth. Surface-level answers score Band 6; layered analysis scores Band 7.',
        bandDescriptors: {
          fluency:
            'Discusses technical and legal concepts fluently, at a pace that suggests genuine familiarity with the topic.',
          vocabulary:
            'Uses tech and privacy vocabulary accurately: "data mining", "algorithmic profiling", "user consent", "data breach", "surveillance capitalism".',
          grammar:
            'Correctly uses passive voice ("User data is harvested and sold to…"), modals of obligation ("Platforms should be required to…"), and complex relative clauses.',
        },
      },
      {
        id: 1103,
        part: 3,
        topic: 'Social Media & Communication',
        question: 'To what extent is social media responsible for the spread of misinformation?',
        followUps: [
          'What can governments and tech companies do to reduce the spread of false information online?',
          'Should individuals be legally accountable for sharing misinformation?',
          'How can people develop better critical thinking skills to evaluate online content?',
        ],
        tips:
          'Distinguish between misinformation (unintentional) and disinformation (deliberate). Precise use of terminology signals the kind of vocabulary range needed for Band 7+ in Part 3.',
        bandDescriptors: {
          fluency:
            'Discusses media literacy and policy issues fluently, with logical transitions between causes, effects, and solutions.',
          vocabulary:
            'Uses media vocabulary with precision: "misinformation", "disinformation", "echo chamber", "fact-checking", "algorithmic amplification", "epistemic crisis".',
          grammar:
            'Accurately uses passive voice for systemic description, complex conditionals for policy proposals, and concession clauses ("Whilst platforms have begun fact-checking content, the scale of the problem means…").',
        },
      },
      {
        id: 1104,
        part: 3,
        topic: 'Social Media & Communication',
        question: 'What impact does social media have on users\' mental health, particularly among young people?',
        followUps: [
          'Should there be age restrictions on social media platforms?',
          'What responsibilities do parents have in managing their children\'s social media use?',
          'Are there any positive effects of social media on mental health?',
        ],
        tips:
          'Balance both negative effects (comparison culture, cyberbullying) and positive ones (community support, mental health awareness communities) to demonstrate a nuanced understanding.',
        bandDescriptors: {
          fluency:
            'Maintains a balanced discussion of both positive and negative impacts, transitioning smoothly between perspectives.',
          vocabulary:
            'Uses psychology and wellbeing vocabulary: "social comparison", "body image", "dopamine loop", "cyberbullying", "digital wellbeing", "anxiety triggers".',
          grammar:
            'Correctly uses causal structures ("Constant exposure to curated images leads to…"), passives, and complex conditional sentences to build the argument.',
        },
      },
      {
        id: 1105,
        part: 3,
        topic: 'Social Media & Communication',
        question: 'How do you think social media platforms should be regulated, and by whom?',
        followUps: [
          'Is self-regulation by social media companies sufficient, or is government intervention necessary?',
          'Do you think different countries should have different rules for social media?',
          'What are the risks of governments having too much control over social media?',
        ],
        tips:
          'Consider the tension between freedom of expression and the need for regulation. Raising both sides of this debate, then offering a reasoned view, is a hallmark of Band 7+ Part 3 discourse.',
        bandDescriptors: {
          fluency:
            'Discusses policy and constitutional concepts fluently, navigating competing arguments with ease.',
          vocabulary:
            'Uses regulatory and political vocabulary: "content moderation", "free speech", "regulatory framework", "antitrust legislation", "platform liability".',
          grammar:
            'Correctly uses modal verbs for obligation and recommendation, passive constructions for institutional roles ("Platforms should be required to…"), and complex subordinate clauses.',
        },
      },
      {
        id: 1106,
        part: 3,
        topic: 'Social Media & Communication',
        question: 'How might communication technology evolve over the next few decades, and what effect will this have on society?',
        followUps: [
          'Will technologies like augmented reality or AI fundamentally change the way humans interact?',
          'Do you think increased technological mediation of communication is ultimately positive or negative for human society?',
          'How might future communication technology affect work and education?',
        ],
        tips:
          'Use hedged future language consistently. Predicting with certainty sounds unnatural; hedging with phrases like "It seems increasingly likely that…" or "One plausible scenario is…" sounds sophisticated and intelligent.',
        bandDescriptors: {
          fluency:
            'Speculates about abstract future scenarios with ease and appropriate linguistic hedging, maintaining a scholarly register.',
          vocabulary:
            'Uses forward-looking technology vocabulary: "augmented reality", "neural interface", "virtual collaboration", "AI-mediated communication", "post-digital society".',
          grammar:
            'Accurately uses future perfect ("By 2050, AI will have transformed…"), passive predictions, complex conditionals, and a variety of sentence structures to build a compelling speculative argument.',
        },
      },
    ],
  },
]
