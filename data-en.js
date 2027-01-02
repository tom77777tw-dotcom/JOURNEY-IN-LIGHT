/**
 * Journey in Light | Personality × Scripture × Life
 * English core data module: site metadata, preference dimensions, life stages,
 * 16 personality titles, 16x (5 strengths + 5 life-attitude reminders),
 * 20 reflection questions, legal notices, disclaimer, and contact details.
 * (365 annual daily devotionals are loaded separately from devotionals-en.js.)
 *
 * Copyright © 2026 Journey in Light · All Rights Reserved · Developer Tom Chen
 */
"use strict";

const SITE_META_EN = {
  brandZh: "Journey in Light",
  brandEn: "JOURNEY IN LIGHT",
  tagline: "Personality × Scripture × Life",
  subtitle: "Walking through every season of life with personality reflection, Scripture guidance, and daily devotionals.",
  developer: "Tom Chen",
  authorUrl: "https://tom77777tw-dotcom.github.io/tomchen/",
  contactEmail: "tom77777tw@gmail.com",
  contactSubject: "Journey in Light | Feedback & Contact",
  year: "2026",
  copyrightLine: "© 2026 Journey in Light (光的旅程) · All Rights Reserved · Developer Tom Chen",
  shortWarning: "[Notice] This personality reflection is an informal MBTI-concept self-awareness tool—not a clinical psychological assessment, medical diagnosis, or substitute for church pastoral care. Scripture excerpts reference the World English Bible (WEB) and Chinese Union Version (CUV); devotionals and guides are original to this site. If you are facing severe emotional distress or a safety crisis, please seek professional help immediately (Taiwan: 1925 / 1995 / 1980 / 113 / 110 / 119; US/Canada: 988; or your local emergency services).",
  privacyLine: "Your quiz results, reading check-ins, and personal notes stay strictly in your local browser storage and are never sent to our server. We use zero Meta tracking SDKs or pixels. Hosting (GitHub Pages) and web fonts (Google Fonts) operate under their respective third-party privacy policies.",
  canonicalUrl: "https://tom77777tw-dotcom.github.io/JOURNEY-IN-LIGHT/",
  storageKey: "lightJourney.v1",
  draftKey: "lightJourney.quizDraft.v1",
  version: "v2.0"
};

const DIMENSIONS_EN = [
  {
    key: "EI",
    badge: "E · I",
    title: "Source of Energy",
    summary: "Extraverted Connection / Introverted Reflection",
    left: { code: "E", label: "Extraverted Connection", desc: "Recharges through interaction, dialogue, and shared action" },
    right: { code: "I", label: "Introverted Reflection", desc: "Restores through solitude, quietness, and inward reflection" }
  },
  {
    key: "SN",
    badge: "S · N",
    title: "Gathering Information",
    summary: "Sensing Details / Intuitive Possibilities",
    left: { code: "S", label: "Sensing Details", desc: "Notices concrete experience, context, and actionable steps" },
    right: { code: "N", label: "Intuitive Possibilities", desc: "Notices symbolic meaning, patterns, and future direction" }
  },
  {
    key: "TF",
    badge: "T · F",
    title: "Making Decisions",
    summary: "Thinking Principles / Feeling Values",
    left: { code: "T", label: "Thinking Principles", desc: "Values consistency, evidence, and objective reasoning" },
    right: { code: "F", label: "Feeling Values", desc: "Values people's emotions, relationships, and shared values" }
  },
  {
    key: "JP",
    badge: "J · P",
    title: "Approach to Life",
    summary: "Judging Structure / Perceiving Flexibility",
    left: { code: "J", label: "Judging Structure", desc: "Prefers clear plans, milestones, and a sense of closure" },
    right: { code: "P", label: "Perceiving Flexibility", desc: "Prefers open space, exploring and adapting as life unfolds" }
  }
];

const STAGES_EN = [
  {
    id: 'student',
    name: 'Student',
    icon: '✧',
    theme: 'Discovery & Roots',
    desc: 'Learning, self-discovery, friendships, and future direction',
    question: 'How can I live as my authentic self in my studies and peer relationships?',
    practice: 'Choose one small step you can practice today, and invite a trusted friend to reflect on it with you.'
  },
  {
    id: 'youth',
    name: 'Young Adult',
    icon: '☀',
    theme: 'Choices & Commitment',
    desc: 'Career, relationships, independence, and calling',
    question: 'How does the success I pursue connect with God’s heart and love for others?',
    practice: 'Write down a major decision you are facing, pray over it, and talk it through with a mature believer.'
  },
  {
    id: 'midlife',
    name: 'Midlife',
    icon: '❋',
    theme: 'Responsibility & Renewal',
    desc: 'Work, family, caregiving, and life integration',
    question: 'In the midst of responsibility and busyness, am I still leaving room for rest, gratitude, and love?',
    practice: 'Set aside one uninterrupted window this week to be fully present with someone you love or rest quietly with God.'
  },
  {
    id: 'senior',
    name: 'Senior',
    icon: '❧',
    theme: 'Wisdom & Legacy',
    desc: 'Reflection, mentoring, hope, and companionship',
    question: 'What has God taught me through the years I have walked, and whom am I willing to pass it on to?',
    practice: 'Record one story of grace you have experienced and share it with a younger person, friend, or small group.'
  }
];

const P_EN = {
  ISTJ: [
    'Faithful Steward',
    'You honor commitments, order, and facts, quietly guarding people and responsibilities through steady action.',
    'Reliable, thorough, faithful to commitments',
    'Guard against valuing procedures above people’s needs; leave room for change and grace.',
    3,
    'God delights in faithfulness—you do not have to anchor your worth in completing every single task flawlessly.',
    'Which responsibility am I invited to carry with grace rather than harsh perfectionism?',
    [
      [15, 'Let steady Scripture reading and study habits be your foundation, while giving yourself permission to make mistakes in unfamiliar areas.'],
      [2, 'Hold to sound principles as you plan career and relationships, and leave space in prayer for unexpected paths.'],
      [0, 'When carrying heavy family and work duties, practice delegating and resting rather than trying to control every detail alone.'],
      [22, 'Turn years of hard-won experience into living testimony, walking beside younger generations with encouragement rather than rigid rules.']
    ]
  ],
  ISFJ: [
    'Gentle Caregiver',
    'You notice quiet needs others often miss, expressing love through practical care and steadfast presence.',
    'Thoughtful, attentive, trustworthy',
    'Resist hiding your own needs out of fear of letting others down; love also requires healthy boundaries and receiving care.',
    5,
    'Love as Christ loves—and allow yourself to be loved, too. Caring for others does not mean limitless pouring out.',
    'How can I care faithfully for others while also being honest about my own needs?',
    [
      [13, 'Build friendships on campus through kindness, and practice speaking up with your own honest opinions.'],
      [16, 'Cultivate mutual respect in close relationships, letting love be shaped by clear boundaries and candid conversation.'],
      [21, 'Alongside caring for your household, invite other family members to share responsibilities and protect time to restore your strength.'],
      [22, 'Let your lived care become a legacy—and receive care from younger loved ones with gratitude for God’s grace.']
    ]
  ],
  INFJ: [
    'Companion of Hope',
    'You attune to deeper meaning, relationships, and the long horizon, often guiding others as they search for hope.',
    'Insightful, empathetic, visionary',
    'Release the burden of thinking you must rescue everyone; embrace your limits and unfinished chapters before God.',
    4,
    'Life’s meaning flows from abiding in Christ, not from feeling endlessly driven to carry a mission.',
    'Can I let myself rest in the Lord even when I cannot yet see the outcome?',
    [
      [15, 'Turn your ideals into small daily steps, making room for classmates who hold different perspectives.'],
      [2, 'As you discern calling and vocation, weigh inner stirrings alongside Scripture, community, and practical realities.'],
      [10, 'Between caring for family and pursuing purpose, find the courage to voice your fatigue and need for support.'],
      [18, 'Accompany the next generation with gentle insight, while holding quiet hope for the chapters of life left unfinished.']
    ]
  ],
  INTJ: [
    'Discerning Architect',
    'You think naturally in long-range direction, systems, and strategy, always looking for meaningful ways to improve.',
    'Strategic, independent, deeply analytical',
    'Avoid letting efficiency dismiss human feelings; practice humility and patient listening amid uncertainty.',
    2,
    'Wisdom does not mean foreseeing everything. Trust the Lord wholeheartedly and welcome feedback from community.',
    'Could my certainty ever become a reason to close out another person’s perspective?',
    [
      [11, 'Alongside your strengths in planning and analysis, seek out differing viewpoints and collaborative learning.'],
      [9, 'Weigh long-term plans alongside justice and mercy rather than pursuing flawless efficiency alone.'],
      [8, 'Listen patiently to the needs of family and colleagues so your strategy becomes service rather than control.'],
      [22, 'Offer your wisdom and perspective freely to younger people without requiring them to walk the exact path you chose.']
    ]
  ],
  ISTP: [
    'Practical Craftsman',
    'You love understanding how things work and excel at crafting simple, hands-on solutions right in the moment.',
    'Observant, hands-on problem solver, calm',
    'Do not fix the problem while overlooking the heart; let relationships receive your patient time, too.',
    7,
    'Practical skill is a gift of stewardship—a quiet way for others to feel genuinely cared for through your hands.',
    'Beyond fixing what is in front of me, how can I also tend to the heart of the person beside me?',
    [
      [3, 'Build confidence through hands-on discovery, and practice sharing your thought process with companions.'],
      [19, 'Put your technical skill and independence to work for real human needs, paying attention to the people behind every task.'],
      [14, 'Listen fully before jumping in to solve family tensions; resist offering a quick fix too soon.'],
      [23, 'Share practical know-how and everyday wisdom with younger generations—working side by side and trading life stories.']
    ]
  ],
  ISFP: [
    'Gentle Creator',
    'You sense beauty and authenticity deeply in everyday life, often expressing care and conviction in uniquely personal ways.',
    'Aesthetic, empathetic, authentic',
    'Avoid steering only by the feeling of the moment; turn heartfelt inspiration into steady, lasting practice.',
    19,
    'Your distinctive way of seeing can shine as quiet light and find enduring direction in God’s truth.',
    'In what way that brings me joy can I also become a blessing to someone else?',
    [
      [7, 'Explore creativity and personal interests at your own pace, while welcoming concrete learning challenges.'],
      [15, 'In relationships and work, anchor your creativity in steady convictions rather than fleeting moods alone.'],
      [4, 'Outside busy daily roles, protect quiet space to abide in Christ so beauty and creativity replenish your soul.'],
      [22, 'Leave living memories of faith through your creations, stories, and simple daily blessings.']
    ]
  ],
  INFP: [
    'Seeker of Grace',
    'You treasure authenticity, inner values, and human dignity, staying steadfast for what truly matters.',
    'Imaginative, compassionate, value-driven',
    'Resist losing heart when reality falls short of your ideal; be willing to begin with one imperfect step.',
    18,
    'Hope is not merely waiting for better days—it is praying and acting in faith inside the reality before us.',
    'How can I carry my ideals gently into today’s imperfect reality?',
    [
      [13, 'As you explore your interests, lay down comparison and let sincerity and effort shape your path over time.'],
      [2, 'Test your ideals through concrete career steps, discerning direction through lived experience and prayer.'],
      [16, 'Hold love for others together with patience and boundaries, refusing to judge family against an idealized script.'],
      [22, 'Gather the stories and values you cherish most to bless fellow seekers across generations.']
    ]
  ],
  INTP: [
    'Inquiring Thinker',
    'You enjoy uncovering underlying principles and exploring the world through thoughtful questions and reasoning.',
    'Curious, logical, conceptual',
    'Do not wait until every question is solved before acting; let relationships and lived experience deepen your understanding.',
    11,
    'The renewing of the mind in faith includes clear thought—and equally includes practice and shared community.',
    'Which truth that I already understand well have I not yet truly lived out?',
    [
      [15, 'Bring your curiosity to Scripture, learning, and hard questions, noting how each truth steps into daily life.'],
      [2, 'When exploring fields and direction, make space for real-world experiments, community feedback, and prayerful discernment.'],
      [8, 'In family conversations, seek to understand feelings first before analyzing the reasoning beneath the issue.'],
      [23, 'Translate years of gathered knowledge into approachable stories, and stay eager to hear younger perspectives.']
    ]
  ],
  ESTP: [
    'Bold Trailblazer',
    'You learn best in motion, reading shifting situations swiftly and stepping forward with courage to solve real challenges.',
    'Action-oriented, adaptable, practical',
    'Guard against chasing momentum at the cost of long-term consequences; pause to discern and listen before leaping.',
    9,
    'Courage walks hand in hand with humility when justice and mercy guide your choices.',
    'Before my next bold move, have I paused long enough to reflect and pray?',
    [
      [3, 'Channel restless energy and curiosity into reliable study habits, practicing faithfulness in small duties.'],
      [2, 'When new opportunities arise, pair courage with thoughtful planning and trusted counsel.'],
      [14, 'Before reacting quickly in conflict, slow down so you can speak truth while keeping love intact.'],
      [19, 'Turn your pioneering spirit into practical service and steady support for younger people finding their footing.']
    ]
  ],
  ESFP: [
    'Joyful Encourager',
    'You spot the beauty in the present moment and lift people around you through warmth, presence, and genuine delight.',
    'Warm, engaging, grounded in the moment',
    'Avoid treating happiness as the sole goal; make room for grief, stillness, and long-term commitment.',
    12,
    'Joy in the Lord can sit alongside difficult emotions and grow into a resilient, enduring hope.',
    'Am I willing to sit quietly beside someone who is hurting and cannot feel joyful right now?',
    [
      [13, 'Use your natural warmth to build friendships while also practicing quiet focus to fulfill your responsibilities.'],
      [4, 'Amid lively social circles and new chapters, keep dedicated time alone with God.'],
      [16, 'Nurture family life with tangible kindness and the willingness to stay present through uncomfortable conversations.'],
      [20, 'Share your life stories with gratitude and joy, while gently accompanying those walking through loss.']
    ]
  ],
  ENFP: [
    'Sower of Hope',
    'You come alive around people and fresh possibilities, naturally sparking imagination and inspiring meaningful change.',
    'Creative, encouraging, connecting',
    'Resist turning every fresh spark into a new promise; focus and faithfulness are what ripen lasting fruit.',
    13,
    'Encouraging others is a radiant ministry—let mutual building grow beyond initial enthusiasm into steady care.',
    'Which calling that once stirred my heart deserves my continued, faithful tending?',
    [
      [3, 'Shape your abundance of ideas into small, finishable projects so you discover your strengths through doing.'],
      [15, 'As you test new paths, focus on one conviction at a time and anchor it in steady Scripture reading and action.'],
      [21, 'Make deliberate trade-offs between creative work and family needs, giving loved ones unhurried time and promise.'],
      [22, 'Spark wonder in younger generations through your stories and creativity, patiently cheering them onto their own path.']
    ]
  ],
  ENTP: [
    'Curious Explorer',
    'You love questioning from fresh angles, linking ideas together, testing assumptions, and inventing unexpected solutions.',
    'Analytical, inventive, nimble',
    'Guard against injuring relationships just to win a debate; pair your love of truth with kindness and listening.',
    14,
    'Honesty in love is more than making a sharp point—it means genuinely caring for the person across from you.',
    'Are my questions leading us toward shared understanding, or trying to prove I am right?',
    [
      [8, 'Put your debating mind in service of truth, practicing understanding a classmate’s view before offering a counter-question.'],
      [9, 'Frame your innovation and career choices within a broader vision of justice and mercy.'],
      [11, 'Stay willing to revisit your assumptions so every family member has equal room to speak.'],
      [23, 'Use lively questions and stories to bridge generations, welcoming younger voices to challenge your thinking, too.']
    ]
  ],
  ESTJ: [
    'Steadfast Organizer',
    'You value accountability, clear goals, and dependable order, rallying resources and teams to carry work across the finish line.',
    'Organized, decisive, dependable',
    'Avoid measuring a person’s whole worth by standards or output; learn the quiet strength of servant leadership.',
    7,
    'Leadership can be a ministry that creates room for people with diverse gifts to flourish.',
    'Do my expectations help the people around me feel respected and supported?',
    [
      [13, 'When leading a class or team, reach out to encourage quieter peers alongside pursuing the goal.'],
      [9, 'Let justice and mercy guide workplace decisions, prizing people over raw results alone.'],
      [0, 'When responsibilities pile high, loosen tight control so your family can share the load and truly rest.'],
      [22, 'Pass on your experience as a living legacy, guiding the next generation toward responsibility with respect and encouragement.']
    ]
  ],
  ESFJ: [
    'Warm Connector',
    'You care deeply about group harmony and everyone’s well-being, weaving strong networks of cooperation and belonging.',
    'Caring, harmonizing, collaborative',
    'Avoid silencing yourself or ducking needed conflict just to keep the peace; real acceptance is not people-pleasing.',
    1,
    'Christ’s welcome invites us to cherish our differences while speaking honestly with one another in truth.',
    'Is there an important issue I have quietly sidestepped just to preserve surface harmony?',
    [
      [5, 'Offer genuine kindness in your circle without tying your self-worth to how widely liked you are.'],
      [14, 'As you build mature relationships, speak honestly about feelings and expectations in mutual respect.'],
      [21, 'Make caregiving a shared household effort, allowing yourself to be supported and cared for, too.'],
      [23, 'Use your gift for bringing people together to nurture small groups, family bonds, and cross-generational gatherings.']
    ]
  ],
  ENFJ: [
    'Gracious Guide',
    'You notice people’s potential and shared consensus, inspiring, walking alongside, and gathering others for meaningful action.',
    'Encouraging, leading, empathetic',
    'Resist taking personal responsibility for someone else’s growth; honor their pace and freedom to choose.',
    13,
    'Truly building others up never requires steering their path—it means encouraging them to grow freely before the Lord.',
    'How can I walk faithfully beside someone instead of deciding their road for them?',
    [
      [7, 'Put your leadership toward peer collaboration so every teammate can contribute their unique strength.'],
      [14, 'In relationships and service, speak truth in love while honoring other people’s decisions and boundaries.'],
      [10, 'Amid family, work, and ministry commitments, admit your limits and welcome others’ help.'],
      [22, 'Turn decades of mentoring into blessing, encouraging younger people to respond to God in their own voice.']
    ]
  ],
  ENTJ: [
    'Purposeful Builder',
    'You naturally chart bold direction, coordinate resources, and mobilize teams to grow through demanding challenges.',
    'Visionary, decisive, integrative',
    'Do not let achievement define your worth or blind you to others’ strain; let authority take the posture of service.',
    9,
    'True leadership reaches beyond bigger and faster—it walks in justice, mercy, and humble companionship.',
    'If success were measured by more than outcomes, how would I redefine it?',
    [
      [13, 'Practice listening to dissenting voices in teams so shared goals and mutual care move forward together.'],
      [2, 'Before major career moves, pray through your motives so strategy serves the values that matter most.'],
      [0, 'Set aside true rest outside ambition and duty, intentionally checking in on the real needs of family and teammates.'],
      [22, 'Nourish the next generation with the faith stories behind your achievements rather than treating their results as your extension.']
    ]
  ]
};

const TYPE_GUIDES_EN = {
  ISTJ: {
    strengths: [
      { title: "Turn Promises into Steady Security", desc: "By following through faithfully in family, work, and church service, your dependability gives everyone around you calm confidence to move forward." },
      { title: "Build Clear, Sustainable Rhythms", desc: "Your gift for order turns Scripture reading, finances, and important duties into manageable habits that bear lasting fruit." },
      { title: "Guard People’s Needs in Quiet Details", desc: "You notice overlooked loose ends early, stepping in to catch gaps and spare your team unnecessary strain." },
      { title: "Bring Grounded Discernment Through Facts", desc: "When opinions swirl loudly, you calmly verify context and details, steering groups away from impulsive moves toward workable steps." },
      { title: "Stand as a Steady Anchor in Uncertain Seasons", desc: "When morale dips or circumstances shift, your quiet perseverance in doing what is right brings deep reassurance to others." }
    ],
    attitudes: [
      { title: "Place People’s Needs Ahead of Procedures", desc: "Systems and plans exist to serve human beings; when surprises interrupt the schedule, tend to the person’s heart before adjusting the process." },
      { title: "Leave Room for Grace Amid Unplanned Change", desc: "A disrupted plan does not equal failure; loosen your grip in the unexpected and trust that God works outside tidy timelines, too." },
      { title: "Lead with Gratitude Before Correction", desc: "Your high standards spring from care, yet naming the effort others have already given softens hearts far more effectively than pointing out flaws alone." },
      { title: "Give Yourself Permission to Rest Imperfectly", desc: "Your worth does not hinge on zero errors or carrying every duty; sharing the load and resting well is faithful stewardship of your body." },
      { title: "Stay Gently Curious Toward Different Styles", desc: "Someone who works more flexibly or intuitively is not necessarily irresponsible; listening a moment longer often uncovers complementary strengths." }
    ]
  },
  ISFJ: {
    strengths: [
      { title: "Remember Small Details That Convey Real Warmth", desc: "You recall preferences, anniversaries, and quiet burdens, offering a timely word that brings genuine healing to the heart." },
      { title: "Put Love into Tangible Everyday Action", desc: "Beyond kind words, you make love visible through a warm meal, a helpful errand, or quiet, faithful companionship." },
      { title: "Create Safe Spaces Where People Unwind", desc: "Your care and trustworthiness turn homes, gatherings, and teams into places of belonging where even shy voices feel safe to open up." },
      { title: "Sustain Vital Behind-the-Scenes Service", desc: "You faithfully handle quiet preparation and cleanup that rarely draw applause, anchoring ministries and households for the long haul." },
      { title: "Sense Tension Early and Gently Ease Conflict", desc: "Attuned to subtle shifts in atmosphere, you offer listening ears and graceful bridges before small misunderstandings harden into rifts." }
    ],
    attitudes: [
      { title: "A Gentle “No” Is Also an Act of Love", desc: "Honoring your time and energy limits keeps you healthy for the long journey; saying yes out of guilt quietly breeds resentment that hurts relationships." },
      { title: "You Do Not Need to Carry Everyone’s Emotions", desc: "Walking beside hurting people matters, yet each person remains responsible for their own choices—you are not called to rescue every crisis." },
      { title: "Practice Naming Your Own Wishes and Fatigue", desc: "Loved ones cannot always read quiet hints; stating your needs clearly also invites them into the joy of loving you well." },
      { title: "Receive Care and Affirmation Simply", desc: "Grace flows both ways; resist rushing to repay kindness or brushing aside praise, and let yourself humbly receive another person’s goodness." },
      { title: "Choose Honest Dialogue Over Quiet Endurance", desc: "Swallowing hurt to protect surface calm slowly creates distance; speaking truth in love is what builds lasting intimacy." }
    ]
  },
  INFJ: {
    strengths: [
      { title: "Hear the Longing and Ache Beneath Words", desc: "You sense what goes unspoken, helping others feel deeply understood in unhurried one-on-one conversations." },
      { title: "Paint Warm, Meaningful Vision for Others", desc: "You weave scattered moments into coherent direction, reminding groups not to lose sight of love and purpose amid daily busyness." },
      { title: "Steady the Uncertain with Quiet Conviction", desc: "When someone loses hope, your insight into their dignity and potential offers gentle support to rise again." },
      { title: "Deepen Reflection Through Words, Art, or Guides", desc: "Turning rich inner reflections into writing, prayer, notes, or creative pieces helps others sort through their own interior world." },
      { title: "Foster Deep Reconciliation in Complex Moments", desc: "Looking past surface friction to underlying motives, you guide difficult conversations back toward shared dignity and common ground." }
    ],
    attitudes: [
      { title: "Embrace Your Limits and Release the Savior Weight", desc: "Brokenness in the world aches deeply, yet God alone is the true Healer; your faithful part is simply to walk the step right in front of you." },
      { title: "Break Lofty Ideals into One Small Step Today", desc: "You need not wait for a flawless blueprint to begin; one humble act of kindness outweighs a perfect plan kept only in your mind." },
      { title: "Protect Uninterrupted Solitude to Recharge", desc: "Deep empathy quietly drains inner reserves; regular quiet walks, Scripture reading, or unscheduled stillness guard you against burnout." },
      { title: "Offer One Candid Conversation Before Withdrawing", desc: "When hurt strikes, it can be tempting to shut the door silently; naming your disappointment and boundary gently often prevents needless loss." },
      { title: "Notice Ordinary Joys and Your Body’s Signals", desc: "Let your mind rest from living only in distant futures or heavy worry; a nourishing meal and solid sleep honor God as well." }
    ]
  },
  INTJ: {
    strengths: [
      { title: "Cut Through Noise to Core Issues and Patterns", desc: "You trace root bottlenecks quickly, helping teams invest finite energy in what yields real, long-term fruit." },
      { title: "Design Clear, Scalable Blueprints", desc: "Beyond casting ideas, you map steps and risks, turning complex visions into durable systems and steady results." },
      { title: "Hold Clear, Independent Judgment Amid Pressure", desc: "Slow to bend with passing moods or crowds, you bring honest, well-reasoned, constructive perspective when it counts most." },
      { title: "Elevate Quality Through Continual Refinement", desc: "Your hunger for truth and excellence inspires peers to think more deeply and build with greater integrity." },
      { title: "Turn Strategy into Protection and Practical Service", desc: "When a discerning mind joins a compassionate heart, you uncover durable solutions that truly shield and bless families, churches, and communities." }
    ],
    attitudes: [
      { title: "Receive the Feeling Before Offering the Fix", desc: "When someone opens up to you, they often want to know you care about their burden before hearing an efficient plan." },
      { title: "Stay Humble and Patient Toward Unfamiliar Views", desc: "Sharp insight never sees the entire picture; inviting feedback from very different personalities catches blind spots you would otherwise miss." },
      { title: "Allow Shared Journeys to Move Slightly Slower", desc: "The worth of work and relationships runs deeper than completion speed; watching teammates grow and feel respected is vital fruit." },
      { title: "Guard Against Sharp Critique—Build Instead of Nitpick", desc: "Your eyes catch flaws effortlessly; sharing the exact same insight with warmth and appreciation opens doors to lasting change." },
      { title: "Practice Surrender Where Control Ends", desc: "Life and faith hold mysteries logic cannot fully map; releasing the urge to calculate every variable invites lighter rest in God." }
    ]
  },
  ISTP: {
    strengths: [
      { title: "Stay Calm in Surprises and Clear Obstacles Fast", desc: "When tension rises and others freeze, you read the scene steadily, pinpoint the issue, and take the cleanest path through." },
      { title: "Offer Tangible Help Through Hands and Craft", desc: "Whether repairing, troubleshooting, or providing practical tech support, your steady action often arrives right when people need it most." },
      { title: "Find Lean, Clever Fixes with Limited Resources", desc: "Unbound by rigid formality, you adapt tools at hand creatively to simplify daunting, tangled problems." },
      { title: "Build Real Mastery Through Hands-On Exploration", desc: "You learn fastest by doing, gathering grounded know-how that equips you to mentor others and handle tough challenges calmly." },
      { title: "Respect People’s Space Without Judgment", desc: "Disliking lecturing or needless interference, your straightforward, relaxed presence helps others feel trusted and at ease." }
    ],
    attitudes: [
      { title: "Make Time for the Heart Alongside the Repair", desc: "Fixing a problem feels gratifying, yet loved ones often treasure your unhurried presence more—try listening two minutes longer before solving." },
      { title: "Put Your Care into Spoken Words Sometimes", desc: "You show affection reliably through deeds, yet an occasional plainspoken thank-you, affirmation, or apology reassures family and friends deeply." },
      { title: "Cultivate Patience for Long-Term Commitments", desc: "Fresh challenges spark your energy, while relationships, Scripture, and health grow through quiet repetition—stay present even in ordinary seasons." },
      { title: "Look One Step Ahead at Impact and Feelings", desc: "Quick improvisation serves you well, yet pausing to check in before big choices or team shifts prevents unnecessary friction." },
      { title: "Let Yourself Ask for Help When Running Low", desc: "Independence is a gift, but you never have to shoulder everything alone; opening up to a trusted friend takes real courage, not weakness." }
    ]
  },
  ISFP: {
    strengths: [
      { title: "Spot Quiet Beauty and Bless Others Through Creativity", desc: "Attuned to color, sound, atmosphere, and texture, you soothe weary hearts through craft, imagery, music, or thoughtful spaces." },
      { title: "Draw Near to Hurting Hearts Without Labels", desc: "You honor each person’s uniqueness without preaching or boxing them in, helping others breathe freely as their real selves." },
      { title: "Live Present to Spot Immediate, Genuine Needs", desc: "You notice the quiet person in the corner, tired eyes, or overlooked kindnesses, responding warmly right in the moment." },
      { title: "Testify to Goodness Through Quiet Everyday Life", desc: "You may not favor long speeches, yet your gentleness, honesty, and care quietly radiate light across years of shared living." },
      { title: "Infuse Routine Tasks with Personal Warmth", desc: "A small thoughtful touch turns plain procedures, gifts, or gatherings into moments brimming with human grace." }
    ],
    attitudes: [
      { title: "Shape Fleeting Inspiration into Gentle Habits", desc: "Moods and sparks rise and fall; simple steady rhythms protect your gifts so they ripen into lasting fruit." },
      { title: "Stay Present Instead of Slipping Away from Tension", desc: "Disagreement feels uncomfortable, yet voicing your heart calmly and firmly honors both your own values and mutual respect." },
      { title: "Separate Helpful Feedback from Personal Rejection", desc: "With a tender heart, a blunt critique can sting deeply; practice distinguishing “this piece can improve” from “I am unloved.”" },
      { title: "Leave Early Breathing Room for Coming Duties", desc: "Savoring today is a gift, and sketching light margins for deadlines, finances, and promises spares you last-minute stress." },
      { title: "Let Your Work and Thoughts Be Seen", desc: "The beauty and insight you notice are meant to be shared; do not tuck away gifts that could bless others out of fear of imperfection." }
    ]
  },
  INFP: {
    strengths: [
      { title: "Hold Deep Empathy for Lonely or Misunderstood Souls", desc: "With profound respect for human dignity and inner struggle, you offer rare, heartfelt welcome where people feel truly seen." },
      { title: "Turn Core Beliefs into Tender, Moving Stories", desc: "Through writing, metaphor, art, or conversation, you awaken longing for love, justice, hope, and deeper meaning." },
      { title: "Keep Conscience and Warmth Alive in Driven Spaces", desc: "Refusing to trade principles for convenience, your integrity reminds teams that human souls matter far more than numbers alone." },
      { title: "Imagine Renewal Where Others See Dead Ends", desc: "When everyone else fixates on limitations, your imagination sees how things could be restored, breathing fresh hope into stuck moments." },
      { title: "Nurture Deep, Enduring Friendships", desc: "Choosing sincerity over small talk, you build a handful of rich relationships that anchor life through every season." }
    ],
    attitudes: [
      { title: "Take One Step Today Inside Imperfect Reality", desc: "Life rarely matches the ideal picture in our minds; rather than pausing in disappointment, start gently with one concrete act of grace." },
      { title: "Separate Strong Feelings from Objective Facts", desc: "Deep emotion is a gift, yet low seasons magnify self-blame or misunderstanding; a calm clarifying question often lightens the weight." },
      { title: "Build Gentle Structure to Carry Your Dreams Home", desc: "Naming one or two priorities each day with clear time windows turns cherished inspiration into a visible path walked out." },
      { title: "Welcome Others’ Love Without an Ideal Script", desc: "People show devotion and effort differently; releasing unspoken scorecards frees you to treasure real, imperfect companions." },
      { title: "Set Healthy Boundaries Instead of Swallowing Hurt", desc: "Empathy is beautiful, yet naming limits honestly protects your inner peace and joy while you keep loving well." }
    ]
  },
  INTP: {
    strengths: [
      { title: "Reach the Heart of Truth Through Sharp Questions", desc: "Unwilling to settle for shallow slogans, you probe premises and context, helping yourself and others build convictions that endure." },
      { title: "Connect Ideas Across Fields into Fresh Frameworks", desc: "You link seemingly distant concepts effortlessly, bringing clean, original insight to stubborn problems." },
      { title: "Steady Heated Discussions with Calm Objectivity", desc: "When emotions flare or camps harden, you clarify terms and logic so dialogue returns to an honest search for what is true." },
      { title: "Bring Lasting Curiosity to Learning and Scripture", desc: "Patient digging into context, wording, and background turns study and Bible reading into a joyful voyage of discovery." },
      { title: "Revise Views Openly When Stronger Evidence Appears", desc: "Willingness to lay aside pride and recalibrate around truth is a rare and precious form of intellectual humility." }
    ],
    attitudes: [
      { title: "Start Loving and Acting Before Every Answer Is Clear", desc: "In faith and life, many insights unlock only after stepping forward in practice—allow yourself to learn and adjust along the way." },
      { title: "Carry Your Thinking Across the Final Mile", desc: "Brilliant reflections kept only in mental drafts bless few; distill your insights into plain, brief notes worth sharing with others." },
      { title: "Tend to the Person Before Testing the Argument", desc: "Spotting a logical gap is rarely unkind in intent, yet an urgent tone can feel like interrogation; a touch of warmth carries truth further." },
      { title: "Use Simple Reminders for Daily Rhythms and Messages", desc: "Deep thought easily blurs clocks, meals, or unanswered texts; light checklists keep daily life and relational trust grounded." },
      { title: "Let Prayer and Community Enrich Your Reason", desc: "Clear understanding matters deeply, and worship, gratitude, bodily rest, and mutual love move truth from the head into the heart." }
    ]
  },
  ESTP: {
    strengths: [
      { title: "Seize the Moment and Turn Ideas into Action Fast", desc: "While others hesitate on the sidelines, you step in, test things live, and break momentum deadlocks for your team." },
      { title: "Stay Agile and Resilient Under Shifting Pressure", desc: "Unexpected turns sharpen your focus; you assess resources rapidly, adapt on the fly, and guide people cleanly through storms." },
      { title: "Bridge Distance Quickly with Warmth and Humor", desc: "Candid, upbeat, and unpretentious, you dissolve awkwardness in unfamiliar rooms and bring gatherings to life." },
      { title: "Spot Urgent Real-World Needs on Sight", desc: "With zero patience for empty talk, you see immediately where things snag and roll up your sleeves to fix what matters now." },
      { title: "Inspire Groups to Step Boldly Beyond Comfort Zones", desc: "Your courage by example encourages cautious teammates to take one step of faith and discover growth they never expected." }
    ],
    attitudes: [
      { title: "Pause Five Minutes to Look, Listen, and Pray First", desc: "Speed is an advantage, yet weighing long-term impact, praying, and checking with a steady friend before major leaps prevents regret." },
      { title: "Pair Direct Honesty with Awareness of Capacity", desc: "Plain talk feels refreshing; delivering the same truth with gentle timing and tone helps people truly hear and receive it." },
      { title: "Practice Steady Faithfulness in Quiet Routines", desc: "Not every day brings fresh adrenaline; keeping promises steadily in ordinary, unglamorous duties is the mark of mature character." },
      { title: "Slow Down to Notice Your Own Fatigue or Loss", desc: "Keeping busy with the next adventure can mask inner weariness; quiet stillness is where your heart genuinely recovers strength." },
      { title: "Guide Your Grit and Boldness with Humility", desc: "Winning feels thrilling, yet the strength people trust most uses courage to shield the vulnerable and lift the team rather than prove who is best." }
    ]
  },
  ESFP: {
    strengths: [
      { title: "Brighten Any Room with Genuine Warmth and Laughter", desc: "Your easy, contagious joy softens tense or tired spaces, helping people sense life’s warmth and goodwill." },
      { title: "Notice Present Beauty and Invite Shared Gratitude", desc: "A warm cup of tea, a glowing dusk, or a simple meal—you savor ordinary moments and remind others to treasure today’s grace." },
      { title: "Welcome Newcomers Quickly Through Warm Presence", desc: "Reading expressions and room energy naturally, you help newcomers belong in small groups and family gatherings right away." },
      { title: "Bring Big Ideas to Life in Approachable Ways", desc: "Through stories, demos, activities, and lived examples, you turn abstract truths into lively moments young and old enjoy." },
      { title: "Comfort the Lonely with Real, Side-by-Side Care", desc: "No fancy speeches needed—a sincere hug, a shared meal, or walking a block together often brings the truest relief." }
    ],
    attitudes: [
      { title: "Make Space for Quiet and Tears, Not Only Smiles", desc: "Spreading cheer is a gift, yet you also deserve room to grieve, tire, and stay still; before God and close friends, honesty outshines cheerfulness." },
      { title: "Keep Simple Long-Term Habits for Savings and Plans", desc: "Delighting in today is wise, and tucking light forethought into finances, time, and health protects your future freedom and peace." },
      { title: "Stay for Honest Talks When Discomfort Arises", desc: "Clarifying friction or naming hurt takes courage; resisting the urge to change the subject or drift away builds sturdier trust." },
      { title: "Balance Lively Gatherings with Solitude Before God", desc: "People energize you, yet deep inner steadiness grows quietly in personal Scripture reading, prayer, and unhurried reflection." },
      { title: "Root Your Worth in God’s Love, Not Applause", desc: "Being welcomed feels sweet, yet even when the room grows quiet or someone misunderstands you, you remain deeply cherished." }
    ]
  },
  ENFP: {
    strengths: [
      { title: "Spot Untapped Light in Others and Cheer Them On", desc: "You notice what makes each person shine, and a heartfelt word of encouragement often marks a turning point in someone’s story." },
      { title: "Unlock Fresh Possibilities When Teams Feel Stuck", desc: "When routine grows stale, you bridge bold ideas across boundaries, breathing hope and life back into service, study, and home." },
      { title: "Weave Warm Bridges Across Different Backgrounds", desc: "Curious and welcoming toward everyone, you cross lines of age, field, and temperament easily to spark unexpected partnerships." },
      { title: "Rally Others Around Meaning Rather Than Mere Duty", desc: "Sharing vision with real heart, you help companions see the love and purpose behind the work instead of grinding out obligations." },
      { title: "Bounce Back After Setbacks with Renewed Hope", desc: "Even when plans bend or fall short, you gather fresh meaning from the detour and keep watching eagerly for the next open door." }
    ],
    attitudes: [
      { title: "Say “Not Yet” Kindly Instead of Promising Every Spark", desc: "Your ideas run rich, while hours and energy stay finite; tending one or two worthy commitments deeply bears far sweeter fruit." },
      { title: "Practice Steady Follow-Through After Excitement Fades", desc: "Beginnings thrill you, yet finishing details builds trust; partnering with a grounded friend helps you cross the final stretch." },
      { title: "Notice When Generous Giving Quietly Drains You", desc: "Tending everyone’s mood takes invisible energy; checking in on sleep, emotions, and quiet time keeps your warmth bright and clear." },
      { title: "Anchor Inspiration with a Date and Next Step", desc: "Next time a meaningful idea stirs, jot down one small action for this week so hope steps steadily into everyday life." },
      { title: "Do Not Read Quietness as Rejection", desc: "More reserved or analytical teammates simply take longer to digest enthusiasm; giving them breathing room often earns deeper support." }
    ]
  },
  ENTP: {
    strengths: [
      { title: "Uncover Blind Spots Through Fresh Angles", desc: "You catch hidden assumptions and unexpected links, asking the one pivot question that opens a stalled discussion wide." },
      { title: "Learn Fast and Remix Ideas into Smart Innovation", desc: "Absorbing new concepts rapidly, you blend insights across fields into agile, forward-looking solutions." },
      { title: "Lighten Heavy Rooms with Nimble Wit", desc: "Quick thinking and playful warmth keep serious conversations mentally vibrant without growing rigid or bleak." },
      { title: "Spot Hidden Opportunity Inside Change", desc: "Instead of shrinking from uncertainty, you test strategies quickly and help groups discover promising new routes forward." },
      { title: "Welcome Honest Questions About Faith and Doubt", desc: "Unfazed by tough topics, your candid openness helps people exploring or wrestling with questions seek grounded truth together." }
    ],
    attitudes: [
      { title: "Aim Conversations at Understanding, Not Winning", desc: "Sharp wit is a gift, yet treating dialogue as a contest puts people on guard; a little extra grace helps truth actually land." },
      { title: "Hear the Real Worry Before Pitching a New Plan", desc: "Cautious pushback is not always stubbornness—it often guards people or real risks; hearing that concern opens doors for your ideas." },
      { title: "Keep Finishing Discipline on Key Promises", desc: "Exploring options always sparkles brighter than executing details; choosing what truly matters and completing it unlocks your gifts." },
      { title: "Avoid Hiding Real Feelings Behind Irony or Jokes", desc: "Cleverness can quietly become armor; in close relationships and prayer, setting analysis down to share vulnerability brings freedom." },
      { title: "Honor Tested Wisdom Alongside Innovation", desc: "Testing old habits fuels renewal, yet ask first what a tradition was built to protect before deciding how best to reshape it." }
    ]
  },
  ESTJ: {
    strengths: [
      { title: "Shape Scattered Ideas into Actionable Plans", desc: "You clarify goals, roles, timelines, and resources swiftly so good intentions move cleanly off paper and into real life." },
      { title: "Build Trust Through Clear Principles and Follow-Through", desc: "Saying what you mean and keeping steady standards lets teammates understand expectations and contribute confidently." },
      { title: "Step Up to Shoulder Hard Duties When Others Hang Back", desc: "When a task feels daunting or calls for tough choices, your decisiveness steadies the group and carries everyone forward." },
      { title: "Steward Group Resources and Commitments Wisely", desc: "Tracking cost, time, and effort closely, you help households, teams, and churches direct resources where they bless people most." },
      { title: "Develop Others Through Honest Feedback and Example", desc: "Naming clear growth steps and modeling them yourself equips eager learners to gain solid, dependable competence." }
    ],
    attitudes: [
      { title: "Set Human Dignity Above Speed and Output", desc: "Finishing well matters, yet never let loved ones or teammates feel reduced to tools; putting people first carries teams farther." },
      { title: "Pause for Another Round of Listening Before Directing", desc: "Your judgment moves briskly, yet making room for quieter voices catches blind spots and builds genuine shared ownership." },
      { title: "Delegate Generously and Allow Different Methods", desc: "Someone taking a different sequence from yours is not necessarily wrong; trusting others to try and own results raises mature leaders." },
      { title: "Lay Down “It All Depends on Me” and Truly Rest", desc: "Constant tension exhausts both you and those you love; admit when you tire, hand control to God, and enjoy unhurried presence." },
      { title: "Balance Candid Correction with Praise and Thanks", desc: "Your eye spots gaps fast; affirming what others got right and poured into the work first makes your guidance warm and convincing." }
    ]
  },
  ESFJ: {
    strengths: [
      { title: "Host Warm Care Networks Where Everyone Is Held", desc: "You notice who has not eaten, who sits alone, and whose household carries strain—turning groups into places that feel like home." },
      { title: "Rally Shared Agreement Through Warm Coordination", desc: "Connecting diverse strengths and hearts naturally, you invite busy people to link arms for service that blesses everyone." },
      { title: "Lift Morale with Generous, Sincere Encouragement", desc: "Quick to spot and voice others’ effort and character, your timely praise breathes fresh strength into tired spirits." },
      { title: "Nurture Lasting Ties Across Family, Friends, and Church", desc: "Remembering milestones, rejoicing in glad days, and standing near in sorrow, you become a trusted anchor across decades." },
      { title: "Turn Compassion into Organized, Lasting Support", desc: "When trouble strikes, you go beyond sympathy—mobilizing meals, schedules, and hands so help arrives promptly and stays steady." }
    ],
    attitudes: [
      { title: "Distinguish True Love from Pleasing Everyone", desc: "No one can satisfy every expectation; honest kindness rooted in truth stays far healthier than forced harmony bought by self-erasure." },
      { title: "Keep Your Own Well-Being on the Priority List", desc: "Putting everyone else first comes naturally, yet tending sleep, feelings, and time with God keeps your generosity from running dry." },
      { title: "Do Not Automatically Blame Yourself for Others’ Moods", desc: "When someone turns quiet or irritable, it usually reflects their own stress rather than a failure on your part to keep things pleasant." },
      { title: "Speak Gently About Boundaries and Misunderstandings", desc: "Dodging conflict brings short-lived calm while letting resentment grow; naming expectations with respect keeps relationships lighter and closer." },
      { title: "Anchor Security in God’s Unconditional Welcome", desc: "Even when your labor goes unseen or unthanked, your worth never rises or falls on being needed or praised." }
    ]
  },
  ENFJ: {
    strengths: [
      { title: "Spot Potential and Walk People Out of Self-Doubt", desc: "Listening closely and affirming real worth, you gently awaken quiet confidence and purpose sleeping in others." },
      { title: "Gather Hearts Around Clear, Warm Shared Vision", desc: "Speaking values straight to the heart, you help teams grasp not merely what to do, but why it truly matters." },
      { title: "Harmonize Diverse Voices into a Growth-Minded Culture", desc: "Prized for making room for everyone’s voice, you find unifying principles amid differences so collaboration helps all grow." },
      { title: "Spark Positive Cycles by Modeling Care and Courage", desc: "Your sincere investment and listening ear naturally move others to look outward and multiply kindness across the group." },
      { title: "Offer Purposeful Presence and Prayer at Crossroads", desc: "When loved ones or younger friends face pivotal choices, your blend of empathy and foresight helps them discern hopeful next steps." }
    ],
    attitudes: [
      { title: "Honor Others’ Pace Without Carrying Their Life Lessons", desc: "Longing for loved ones to thrive comes from love, yet companionship is not steering; let each person choose and grow before God." },
      { title: "Watch for Caregiver Fatigue from Over-Investing", desc: "Constantly holding others’ stories makes it easy to forget you need tending, too; share your own fragility regularly with a trusted friend." },
      { title: "Stay Grounded Under Criticism Instead of Self-Rejecting", desc: "Because you care deeply about relationships, one mismatch or pushback can sting hard; sift what is useful calmly without condemning yourself." },
      { title: "Ask Whether They Want Listening or Direction First", desc: "Sometimes a friend simply longs for quiet company; asking gently, “Would you rather I listen or think through options with you?” shows rare care." },
      { title: "Treat Quiet Solitude as the Root of Service, Not Laziness", desc: "Stepping back to rest with God and savor simple pleasures keeps the spring of your love clear, joyful, and enduring." }
    ]
  },
  ENTJ: {
    strengths: [
      { title: "Chart Bold, Clear Direction to Break Stalemates", desc: "Reading trends and leverage quickly, you set meaningful goals and crisp strategy paths for stagnant teams or projects." },
      { title: "Align People and Resources to Build Real Outcomes", desc: "Steady before complex demands, you pair strengths well, remove roadblocks, and turn ambitious visions into lasting reality." },
      { title: "Unlock Potential Through High Standards and Candor", desc: "Believing teams can reach further, your clear challenge and trust push companions past self-imposed ceilings." },
      { title: "Bring Decisive Calm During Storms and Shifts", desc: "When uncertainty rattles the room, your crisp analysis, timely choices, and willingness to own results show people a way forward." },
      { title: "Use Leadership Influence to Champion Justice and Others", desc: "When vision joins humble service, you build durable resources and open doors that bless many who lacked support." }
    ],
    attitudes: [
      { title: "Refuse to Measure Worth Solely by Progress and Wins", desc: "Your value rests in God’s love rather than the next milestone; the people around you are beloved lives, never line items on a scorecard." },
      { title: "Slow Down to Hear Quieter and Dissenting Voices", desc: "Confidence serves you well, yet making real room for differing views sharpens decisions and wins heartfelt trust across the team." },
      { title: "Practice Tenderness, Vulnerability, and Thanks", desc: "Family and friends long to meet the real person, not only the tireless commander; naming what you need brings hearts closer immediately." },
      { title: "Respect Different Paces and Capacities", desc: "Your stamina and drive often outpace the room; noticing early signs of fatigue and adjusting tempo carries everyone farther together." },
      { title: "Schedule Goal-Free Rest and Unhurried Presence", desc: "Protect a weekly window free of reviews and to-do lists—sharing a meal, walking, reading Scripture, and praying to recalibrate in grace." }
    ]
  }
};

const QUESTIONS_EN = [
  ['EI', 'After a full, busy day, how do you usually restore your energy?', 'Catching up, talking, or doing something fun with familiar people', 'Taking quiet time alone to sort through my thoughts and feelings', 'E', 'I'],
  ['SN', 'When learning something new, what naturally catches your attention first?', 'Concrete facts, real examples, and practical steps I can use right away', 'Underlying concepts, fresh possibilities, and future connections', 'S', 'N'],
  ['TF', 'During a tough group decision, what do you weigh first?', 'Whether principles, evidence, and logic remain fair and consistent', 'Each person’s situation, feelings, and our shared values', 'T', 'F'],
  ['JP', 'Looking at the week ahead, which feels better to you?', 'Mapping out priorities ahead of time and moving steadily through the plan', 'Keeping things flexible so I can adjust and discover as the week unfolds', 'J', 'P'],
  ['EI', 'When joining a small group or unfamiliar circle, you usually:', 'Observe and reflect quietly first, speaking up once I feel settled', 'Engage right away, discovering what I think as the conversation flows', 'I', 'E'],
  ['SN', 'When reading a Scripture passage or story, what draws you in most?', 'Its symbolism, deeper meaning, and what it might point toward', 'The storyline, context, and clear lessons I can apply directly', 'N', 'S'],
  ['TF', 'When a friend asks for advice on a plan, you lean toward:', 'Understanding their feelings and hopes first to find what fits them best', 'Analyzing the plan’s pros, cons, and logic first before sharing suggestions', 'F', 'T'],
  ['JP', 'When tackling a long-term project, you feel most comfortable:', 'Exploring and refining as I go while keeping new options open', 'Setting clear milestones and a schedule, then completing it step by step', 'P', 'J'],
  ['EI', 'When a fresh idea pops up, how do you usually work it out?', 'Talking it through with someone to let the idea take shape', 'Thinking it over privately first before choosing what to share', 'E', 'I'],
  ['SN', 'When facing an unfamiliar problem, your instinct goes first to:', 'Checking past experience, specifics, and information I can verify', 'Imagining possible directions, patterns, and inventive approaches', 'S', 'N'],
  ['TF', 'When two reasonable choices feel closely balanced, you prefer the option that:', 'Aligns best with consistent principles and objective criteria', 'Honors personal values and relational needs most deeply', 'T', 'F'],
  ['JP', 'If a free afternoon unexpectedly opens up on your day off, you prefer to:', 'Decide what to do and sketch a simple plan for the time', 'Go with the mood and whatever opportunity feels inviting in the moment', 'J', 'P'],
  ['EI', 'In group gatherings, you tend to leave most fulfilled by:', 'A few unhurried, deeper conversations with room to breathe', 'Mingling across different people and drawing energy from the lively mix', 'I', 'E'],
  ['SN', 'When someone floats a brand-new proposal, your mind jumps first to:', 'What new directions or bigger possibilities could grow from this?', 'How will we actually carry it out, and what resources does it take?', 'N', 'S'],
  ['TF', 'When opinions clash, what matters more to you in the moment?', 'Understanding one another and protecting our relationship and values', 'Clarifying the disagreement to reach the soundest, most consistent answer', 'F', 'T'],
  ['JP', 'When plans suddenly shift, how do you typically react?', 'Curious about new possibilities and glad to adapt on the go', 'Eager to put a fresh plan and clear expectations back in place quickly', 'P', 'J'],
  ['EI', 'When preparing an important talk or sharing, what comes more naturally?', 'Speaking ideas aloud to someone first and shaping them through feedback', 'Reading and writing quietly by myself before sharing them aloud', 'E', 'I'],
  ['SN', 'Which teaching or sharing style do you enjoy more?', 'Concrete stories, everyday steps, and hands-on practice', 'The big picture, meaningful links, and big ideas worth exploring', 'S', 'N'],
  ['TF', 'What kind of feedback do you appreciate most from others?', 'Direct and clear, pointing straight to what can be improved', 'Recognizing my effort and feelings first, then gently noting where to grow', 'T', 'F'],
  ['JP', 'As a deadline approaches, you generally prefer to:', 'Finish early and double-check the details ahead of time', 'Leave space to explore ideas and bring it together in a focused final push', 'J', 'P']
];

const LEGAL_SECTIONS_EN = {
  about: {
    tabLabel: "About",
    title: "About Journey in Light",
    paragraphs: [
      "Journey in Light | Personality × Scripture × Life is a static web companion designed for daily devotionals and gentle self-reflection. Through an informal 20-question personality reflection, 16 inspiring life titles with strengths and life-attitude reminders, 4 life-stage guides, and 365 annual daily devotionals (12 themed units cycling each year), it invites you to slow down in every season, know yourself more honestly, and draw closer to God.",
      "Every personality preference carries gifts worth cherishing and areas inviting steady growth. Rather than putting anyone in a box, we encourage bringing your everyday tendencies into Scripture and prayer—walking humbly in love and honesty with others.",
      "Privacy by design: This site has no backend database, and your quiz answers and personal notes are never sent to our server. We use zero Meta tracking SDKs or pixels. Your nickname, reflection results, text size and theme preferences, reading check-ins, devotional notes, and discussion records stay solely in your browser’s local storage (localStorage: lightJourney.v1; quiz drafts and external Bible prompt preferences are held temporarily in sessionStorage). Site hosting (GitHub Pages) and web fonts (Google Fonts) operate under their respective third-party privacy policies. You can wipe all stored data anytime via “Clear All Local Data” in the footer or under “My Guide.”"
    ],
    showPrivacyLink: true,
    showContactCta: true
  },
  copyright: {
    tabLabel: "Copyright",
    title: "Copyright Notice",
    owner: "All Rights Reserved · Developer Tom Chen (Copyright © 2026 Journey in Light (光的旅程). All Rights Reserved.)",
    items: [
      {
        heading: "1. Intellectual Property",
        body: "All source code, interface design, visual layout, 20-question reflection items, 16 life titles with strengths and life-attitude guides, 4 life-stage guides, 365 annual daily devotionals, and shareable card templates presented on Journey in Light | Personality × Scripture × Life are created and maintained by developer Tom Chen and protected under applicable copyright laws and international conventions."
      },
      {
        heading: "2. Scripture Excerpts & Original Reflections",
        body: "Scripture excerpts referenced on this site draw from the World English Bible (WEB, public domain) and the Chinese Union Version (CUV, public domain). All devotional reflections, meditation prompts, practical steps, life-title metaphors, and small-group discussion questions are original to this site. For deeper study, please read excerpts alongside the full biblical context."
      },
      {
        heading: "3. Free Personal & Small-Group Non-Commercial Use",
        body: "Individuals, families, and church small groups are warmly welcome to use this site free of charge for non-commercial purposes and share devotionals or personal result cards via the built-in share tools. When sharing or reposting, please preserve the site name “Journey in Light” and credit developer Tom Chen without altering or removing copyright notices."
      },
      {
        heading: "4. Commercial Use Prohibited Without Permission",
        body: "Without prior written consent from developer Tom Chen, no individual, organization, or commercial entity may reproduce, adapt, publicly transmit, distribute, resell, scrape in bulk, or repurpose the question bank, guides, or devotionals for paid courses, for-profit events, or commercial services."
      },
      {
        heading: "5. Concept & Trademark Notice",
        body: "MBTI® is a registered trademark of The Myers-Briggs Company. This website is an independently designed, informal self-reflection tool and is not affiliated with, endorsed by, or sponsored by any official MBTI organization or psychological test publisher."
      }
    ]
  },
  disclaimer: {
    tabLabel: "Disclaimer",
    title: "Notices & Disclaimer",
    importantBanner: "[Important Notice] This site cannot provide real-time psychological or medical crisis intervention. If you or someone you love is facing severe emotional distress, depression, anxiety, thoughts of self-harm, bullying, or domestic violence, please reach out right away to trusted people and professional support. Taiwan: 1925 (MOHW Mental Health Helpline) / 1995 (Lifeline) / 1980 (Teacher Chang) / 113 (Protection Hotline) / 110 (Police) / 119 (Emergency Medical Services). US/Canada: call or text 988; elsewhere, contact your local emergency services.",
    items: [
      {
        heading: "1. Not a Clinical Assessment or Medical Diagnosis",
        body: "The 20-question reflection and 16-type overview on this site are offered purely for general self-awareness—not as a norm-referenced, standardized psychometric test, clinical psychological evaluation, or medical diagnosis. They never substitute for the care of a physician, clinical psychologist, or licensed counselor."
      },
      {
        heading: "2. Not Theological Authority or a Substitute for Pastoral Care",
        body: "The “life titles” and personality reflections are reflective metaphors, not biblical categories of personality, divine calling, spiritual gifts, or spiritual maturity. Please read Scripture in its full context and discern growth alongside pastors and mature believers in your church community."
      },
      {
        heading: "3. Do Not Label Others or Rely on This Alone for Major Decisions",
        body: "Personality preferences grow and flex across seasons, roles, and contexts. Never use results to judge others, rank spiritual maturity, or serve as the sole basis for hiring, performance reviews, academic tracks, marriage decisions, or major financial choices."
      },
      {
        heading: "4. Mental Health & Emergency Support Notice",
        body: "Devotionals and self-reflection cannot replace professional medical care or counseling. If you or someone nearby experiences deep hopelessness, prolonged sleeplessness, emotional overwhelm, or immediate safety risks, please contact trusted friends, family, and professional help promptly (Taiwan: 1925 / 1995 / 1980 / 113 / 110 / 119; US/Canada: 988; or your local emergency services)."
      },
      {
        heading: "5. Local Data Storage & As-Is Service",
        body: "Your reading check-ins, devotional notes, and discussion entries are stored only in your current browser’s local storage; clearing browser data, using private browsing, or switching devices will erase them. Please back up regularly from the Daily Devotional page using “Export Full Backup (.json)” (supports import and restore on a new device) or “Export Plain-Text Journal (.txt).” This site is provided free of charge “as is,” and the developer assumes no direct or indirect liability for changes or disruptions caused by external links (such as Bible Gateway) or third-party sharing platforms."
      }
    ]
  },
  contact: {
    tabLabel: "Contact",
    title: "Contact the Developer (Tom Chen)",
    intro: "Thank you for visiting Journey in Light. Whether you noticed a typo, have feedback on Scripture formatting or accessibility, want to suggest a feature, or wish to inquire about non-commercial or licensing use, you are warmly welcome to reach out by email.",
    topics: [
      "Scripture reference, devotional text, or typo corrections",
      "Mobile/desktop layout feedback and feature suggestions",
      "Church small-group, family gathering, or non-profit inquiries",
      "Copyright permissions and collaboration requests"
    ],
    responseNote: "The developer reads and replies as time allows. For any urgent emotional or personal safety crisis, please do not wait for an email reply—call 1925 / 1995 / 1980 / 113 / 110 / 119 in Taiwan, 988 in the US/Canada, or your local emergency services right away."
  }
};
