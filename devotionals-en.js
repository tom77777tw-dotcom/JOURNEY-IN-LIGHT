/**
 * Journey in Light | Personality × Scripture × Life
 * 365 Annual Daily Devotionals (12 Thematic Units, cycling annually) — English Edition
 * Scripture excerpts adapted in public-domain World English Bible (WEB) style;
 * reflections, questions, and daily actions are original.
 * Indices 0–23 remain 1:1 aligned with devotionals.js and the 16 personality type guides.
 *
 * Copyright © 2026 Journey in Light (光的旅程) · All Rights Reserved · Developer Tom Chen
 */
"use strict";

const DEVOTIONAL_UNITS_EN = [
  {
    "id": 1,
    "name": "Grace & Rest",
    "desc": "Receiving God's mercy, rest, and acceptance anew in the midst of a busy life",
    "start": 0,
    "end": 30,
    "count": 31
  },
  {
    "id": 2,
    "name": "Self-Knowledge & Acceptance",
    "desc": "Letting go of comparison and perfectionism to cherish how uniquely you are made",
    "start": 31,
    "end": 59,
    "count": 29
  },
  {
    "id": 3,
    "name": "Wisdom & Discernment",
    "desc": "Slowing down to test what is true and staying clear-headed in daily choices",
    "start": 60,
    "end": 90,
    "count": 31
  },
  {
    "id": 4,
    "name": "Faith & Surrender",
    "desc": "Learning to place your worries in the Lord's hands amid unknowns and storms",
    "start": 91,
    "end": 120,
    "count": 30
  },
  {
    "id": 5,
    "name": "Love & Relational Healing",
    "desc": "Practicing forgiveness, healthy boundaries, attentive listening, and peacemaking",
    "start": 121,
    "end": 151,
    "count": 31
  },
  {
    "id": 6,
    "name": "Work, Calling & Faithfulness",
    "desc": "Bringing integrity, diligence, rest, and purpose into your daily vocation",
    "start": 152,
    "end": 181,
    "count": 30
  },
  {
    "id": 7,
    "name": "Family & Mutual Care",
    "desc": "Protecting and caring for those closest to you with wisdom, respect, and gentleness",
    "start": 182,
    "end": 212,
    "count": 31
  },
  {
    "id": 8,
    "name": "Trials & Living Hope",
    "desc": "Holding on to small, steady light while walking through valleys and loss",
    "start": 213,
    "end": 243,
    "count": 31
  },
  {
    "id": 9,
    "name": "Prayer, Worship & Listening",
    "desc": "Walking and speaking honestly with God in stillness and everyday fragments of time",
    "start": 244,
    "end": 273,
    "count": 30
  },
  {
    "id": 10,
    "name": "Practicing Gratitude & Joy",
    "desc": "Counting small overlooked mercies to nurture a generous, open heart",
    "start": 274,
    "end": 304,
    "count": 31
  },
  {
    "id": 11,
    "name": "Humility, Justice & Service",
    "desc": "Laying aside pride and indifference to roll up your sleeves in justice and mercy",
    "start": 305,
    "end": 334,
    "count": 30
  },
  {
    "id": 12,
    "name": "Being Light & Passing It On",
    "desc": "Sharing the stories, encouragement, and light you have received with the next generation",
    "start": 335,
    "end": 364,
    "count": 30
  }
];

const D_EN = [
  {
    "title": "Stillness Before God",
    "ref": "Psalm 46:10",
    "query": "Psalm 46:10",
    "verse": "Be still, and know that I am God.",
    "thought": "Stillness is not giving up responsibility; it is admitting that we cannot control everything. Bring today's anxieties before God, and sort out anew what is yours to do and what needs to be entrusted to Him.",
    "q": "What control do I most need to release right now?",
    "act": "Spend three minutes in quiet prayer without rushing to give yourself an answer.",
    "unit": 1
  },
  {
    "title": "Accepting One Another in Love",
    "ref": "Romans 15:7",
    "query": "Romans 15:7",
    "verse": "Therefore accept one another, even as Christ also accepted you, to the glory of God.",
    "thought": "Different personalities do not mean different worth. Christ's welcome invites us to look past personal preferences and honor others as they are.",
    "q": "Whose personality or way of doing things do I find hardest to accept?",
    "act": "Offer a little extra patience today to someone who is different from you.",
    "unit": 1
  },
  {
    "title": "Wisdom Begins with Trust",
    "ref": "Proverbs 3:5–6",
    "query": "Proverbs 3:5-6",
    "verse": "Trust in Yahweh with all your heart, and don't lean on your own understanding. In all your ways acknowledge him, and he will make your paths straight.",
    "thought": "Reason and planning are gifts, yet they do not need to be your only support. Let prayer and Scripture be the foundation of your discernment.",
    "q": "Which decision in front of me needs more surrender?",
    "act": "Write down one plan you are holding and invite God to adjust its direction.",
    "unit": 1
  },
  {
    "title": "Faithful in Small Things",
    "ref": "Luke 16:10",
    "query": "Luke 16:10",
    "verse": "He who is faithful in a very little is faithful also in much.",
    "thought": "Growth is not measured only by visible achievements; it is shaped by sincerity and reliability in everyday choices.",
    "q": "Which small matter today deserves my wholehearted care?",
    "act": "Complete one ordinary responsibility that is easy to overlook.",
    "unit": 1
  },
  {
    "title": "Abiding in Christ",
    "ref": "John 15:5",
    "query": "John 15:5",
    "verse": "I am the vine. You are the branches. He who remains in me and I in him bears much fruit, for apart from me you can do nothing.",
    "thought": "Lasting fruit grows from staying connected to the Lord, not merely from striving to prove yourself. Return to relationship before stepping into your tasks.",
    "q": "Have I been putting results ahead of my relationship with the Lord?",
    "act": "Read Scripture and pray before starting an important task today.",
    "unit": 1
  },
  {
    "title": "Love One Another",
    "ref": "John 13:34",
    "query": "John 13:34",
    "verse": "A new commandment I give to you, that you love one another. Just as I have loved you, you also love one another.",
    "thought": "Love is more than a feeling or a personality trait; it is the willingness to act for another person's good.",
    "q": "How can I live out practical love in one relationship right now?",
    "act": "Reach out first to someone who could use some company today.",
    "unit": 1
  },
  {
    "title": "Renewed Strength",
    "ref": "Isaiah 40:31",
    "query": "Isaiah 40:31",
    "verse": "But those who wait for Yahweh will renew their strength.",
    "thought": "Waiting can be a posture of faith. When you are weary, there is no shame in pausing to receive fresh strength.",
    "q": "What signals are my body and mind sending that I need rest?",
    "act": "Set aside a block of time for genuine rest today.",
    "unit": 1
  },
  {
    "title": "Serving with Your Gifts",
    "ref": "1 Peter 4:10",
    "query": "1 Peter 4:10",
    "verse": "As each has received a gift, employ it in serving one another, as good managers of the grace of God in its various forms.",
    "thought": "Our diverse abilities can become channels of service, though personality itself is not the same thing as a spiritual gift.",
    "q": "Which abilities of mine could offer practical help to someone nearby?",
    "act": "Use one of your strengths today to help a person in your life.",
    "unit": 1
  },
  {
    "title": "Quick to Listen",
    "ref": "James 1:19",
    "query": "James 1:19",
    "verse": "So, then, let every person be swift to hear, slow to speak, and slow to anger.",
    "thought": "Listening gives the other person room to breathe and helps us keep our discernment steady when emotions run high.",
    "q": "In which recent conversation did I jump to a conclusion too quickly?",
    "act": "In one conversation today, wait until the other person finishes before responding.",
    "unit": 1
  },
  {
    "title": "Walking Humbly",
    "ref": "Micah 6:8",
    "query": "Micah 6:8",
    "verse": "He has shown you, O man, what is good. What does Yahweh require of you, but to act justly, to love mercy, and to walk humbly with your God?",
    "thought": "Justice, mercy, and humility do not compete with one another; they are meant to walk together through ordinary life.",
    "q": "Where I hold strong convictions, how can I keep both principle and mercy together?",
    "act": "In a moment of disagreement today, choose both respect and honesty.",
    "unit": 1
  },
  {
    "title": "Laying Down Your Worries",
    "ref": "1 Peter 5:7",
    "query": "1 Peter 5:7",
    "verse": "Cast all your worries on him, because he cares for you.",
    "thought": "God's care does not erase difficulty. You can seek practical support while bringing every worry honestly into His hands.",
    "q": "What have I been carrying all by myself?",
    "act": "Pray about one worry, and tell someone you trust what you need.",
    "unit": 1
  },
  {
    "title": "A Renewed Mind",
    "ref": "Romans 12:2",
    "query": "Romans 12:2",
    "verse": "Don't be conformed to this world, but be transformed by the renewing of your mind.",
    "thought": "Personality is not a fixed fate. Renewal teaches us, step by step, to practice new attitudes and new ways of responding.",
    "q": "Which habitual reaction needs a fresh look before God?",
    "act": "Choose one response today that differs from your usual habit and shows greater love.",
    "unit": 1
  },
  {
    "title": "Joy in the Lord",
    "ref": "Philippians 4:4",
    "query": "Philippians 4:4",
    "verse": "Rejoice in the Lord always! Again I will say, 'Rejoice!'",
    "thought": "Joy is not pretending sadness does not exist; it is remembering that in every season we still have a Lord we can pray to and lean upon.",
    "q": "What specific things am I grateful for today?",
    "act": "Write down three concrete reasons to give thanks.",
    "unit": 1
  },
  {
    "title": "Building One Another Up",
    "ref": "1 Thessalonians 5:11",
    "query": "1 Thessalonians 5:11",
    "verse": "Therefore exhort one another, and build each other up, even as you also do.",
    "thought": "Sincere encouragement strengthens a heart and lends a steady hand when someone has stumbled.",
    "q": "Who could use an honest word of encouragement from me?",
    "act": "Send a specific, heartfelt message of blessing to someone today.",
    "unit": 1
  },
  {
    "title": "Speaking Truth in Love",
    "ref": "Ephesians 4:15",
    "query": "Ephesians 4:15",
    "verse": "Speaking truth in love, we may grow up in all things into him who is the head, Christ.",
    "thought": "Honesty is not an excuse for sharpness, and gentleness need not turn into avoidance. Love and truth belong side by side.",
    "q": "What truth do I need to share in a gentler way?",
    "act": "Practice expressing yourself with the words: 'I feel... and I need...'",
    "unit": 1
  },
  {
    "title": "A Lamp for Your Feet",
    "ref": "Psalm 119:105",
    "query": "Psalm 119:105",
    "verse": "Your word is a lamp to my feet, and a light for my path.",
    "thought": "God's word may not reveal every turn of the road at once, yet it always gives enough light for the next faithful step.",
    "q": "What single step can I take in line with truth today?",
    "act": "Pick one verse and put it into concrete action before the day ends.",
    "unit": 1
  },
  {
    "title": "Love Is Patient",
    "ref": "1 Corinthians 13:4",
    "query": "1 Corinthians 13:4",
    "verse": "Love is patient and is kind.",
    "thought": "Patience does not mean allowing harm; it means treating others with kindness and hope inside healthy boundaries.",
    "q": "In which relationship do I need both more kindness and clearer boundaries?",
    "act": "Slow down one reaction today and consider what the other person is facing.",
    "unit": 1
  },
  {
    "title": "The Lord Is My Shepherd",
    "ref": "Psalm 23:1",
    "query": "Psalm 23:1",
    "verse": "Yahweh is my shepherd; I shall lack nothing.",
    "thought": "Security in life is not confined to possessions, ability, or others' approval. This psalm invites us to trust the Shepherd who watches over His flock.",
    "q": "Where have I been placing my sense of security lately?",
    "act": "Name one insecurity in prayer and place it in the Lord's hands.",
    "unit": 1
  },
  {
    "title": "Steadfast in Hope",
    "ref": "Romans 12:12",
    "query": "Romans 12:12",
    "verse": "Rejoice in hope; endure in troubles; continue steadfastly in prayer.",
    "thought": "Enduring hope is not escaping reality; it is finding the strength to keep walking even when the way is hard.",
    "q": "What situation calls for steady prayer rather than a hurried surrender?",
    "act": "Set aside five minutes today to pray for one long-standing need.",
    "unit": 1
  },
  {
    "title": "Light of the World",
    "ref": "Matthew 5:14",
    "query": "Matthew 5:14",
    "verse": "You are the light of the world. A city located on a hill can't be hidden.",
    "thought": "Witness is carried not only in words, but also through everyday kindness, integrity, and responsibility in our relationships.",
    "q": "What action in my daily setting could quietly bring light?",
    "act": "Do one kind deed today without expecting anything in return.",
    "unit": 1
  },
  {
    "title": "Thanks in Every Season",
    "ref": "1 Thessalonians 5:16–18",
    "query": "1 Thessalonians 5:16-18",
    "verse": "Always rejoice. Pray without ceasing. In everything give thanks.",
    "thought": "Gratitude does not call hardship good; it trains us to notice grace and steady support right inside our circumstances.",
    "q": "Whose quiet support have I begun to take for granted?",
    "act": "Thank someone who has stood by you or helped carry your load.",
    "unit": 1
  },
  {
    "title": "Looking Beyond Yourself",
    "ref": "Philippians 2:4",
    "query": "Philippians 2:4",
    "verse": "Don't look only to your own interests, but also to the interests of others.",
    "thought": "Caring for others does not mean emptying yourself dry. Healthy love builds mutual care rather than one-sided exhaustion.",
    "q": "How can I hold a healthier balance between caring for myself and caring for others?",
    "act": "Ask someone today what they practically need, and help within your means.",
    "unit": 1
  },
  {
    "title": "Remembering His Benefits",
    "ref": "Psalm 103:2",
    "query": "Psalm 103:2",
    "verse": "Praise Yahweh, my soul, and don't forget all his benefits.",
    "thought": "Looking back on past grace reminds us that our lives are not sustained by lonely effort alone.",
    "q": "Which past season clearly showed me God's kindness?",
    "act": "Write down one grateful memory to keep for your future self.",
    "unit": 1
  },
  {
    "title": "Walking Together",
    "ref": "Ecclesiastes 4:9",
    "query": "Ecclesiastes 4:9",
    "verse": "Two are better than one, because they have a good reward for their labor.",
    "thought": "A life of faith needs companions, along with the humility to admit our limits and hold one another up.",
    "q": "Who could I invite to read Scripture or pray alongside me?",
    "act": "Ask one person to read today's passage with you and share what stood out.",
    "unit": 1
  },
  {
    "title": "Quiet Morning Light",
    "ref": "Lamentations 3:22–23",
    "query": "Lamentations 3:22-23",
    "verse": "It is because of Yahweh's loving kindnesses that we are not consumed, because his compassion doesn't fail. They are new every morning. Great is your faithfulness.",
    "thought": "Each new morning reminds us that yesterday's regrets do not define today. Before the rush begins, allow yourself to receive renewal offered freely.",
    "q": "What weariness do I most want to place in God's mercy this morning?",
    "act": "Take three slow breaths as you start the day and quietly say, 'There is new grace today.'",
    "unit": 1
  },
  {
    "title": "Rest Freely Given",
    "ref": "Matthew 11:28",
    "query": "Matthew 11:28",
    "verse": "Come to me, all you who labor and are heavily burdened, and I will give you rest.",
    "thought": "Jesus does not ask us to fix everything before coming close. True rest starts when we admit we are tired and come to Him just as we are.",
    "q": "What heavy load have I been straining to carry without setting it down?",
    "act": "Put down your phone and work twenty minutes early tonight, and simply sit quietly.",
    "unit": 1
  },
  {
    "title": "Green Pastures and Quiet Waters",
    "ref": "Psalm 23:2–3",
    "query": "Psalm 23:2-3",
    "verse": "He makes me lie down in green pastures. He leads me beside still waters. He restores my soul. He guides me in the paths of righteousness for his name's sake.",
    "thought": "A shepherd knows when the flock needs to pause. A restored soul is often born in moments when we slow down and let ourselves be cared for.",
    "q": "How long has it been since I gave my heart unhurried quiet with no agenda?",
    "act": "Take a fifteen-minute walk without audio, noticing only the light around you and your breath.",
    "unit": 1
  },
  {
    "title": "Sufficient Grace",
    "ref": "2 Corinthians 12:9",
    "query": "2 Corinthians 12:9",
    "verse": "He has said to me, 'My grace is sufficient for you, for my power is made perfect in weakness.'",
    "thought": "We like to prove our safety by looking strong, yet grace becomes easiest to see right where our strength runs out.",
    "q": "Am I criticizing myself over a weakness while forgetting that grace still meets me there?",
    "act": "Over one thing you cannot handle alone, practice saying plainly: 'My capacity is limited right now; I need help.'",
    "unit": 1
  },
  {
    "title": "Sleeping in Peace",
    "ref": "Psalm 4:8",
    "query": "Psalm 4:8",
    "verse": "In peace I will both lay myself down and sleep, for you alone, Yahweh, make me live in safety.",
    "thought": "Sleep is an act of faith: admitting the world does not depend on us staying awake to hold it together. Leave unfinished troubles with God and rest.",
    "q": "Which looping thought before bed most often steals my peace?",
    "act": "Write tonight's worries on a sheet of paper, close it, pray briefly, and go to sleep.",
    "unit": 1
  },
  {
    "title": "The Gift of Sabbath",
    "ref": "Mark 2:27",
    "query": "Mark 2:27",
    "verse": "He said to them, 'The Sabbath was made for man, not man for the Sabbath.'",
    "thought": "Rest is not laziness; it is a healthy rhythm given by our Creator. You do not have to check off every task before allowing yourself to catch your breath.",
    "q": "Do I often feel guilty when resting? Where did that thought come from?",
    "act": "Block out one protected window of rest on your calendar for this week.",
    "unit": 1
  },
  {
    "title": "Peace Held in Grace",
    "ref": "John 14:27",
    "query": "John 14:27",
    "verse": "Peace I leave with you. My peace I give to you; not as the world gives, I give to you. Don't let your heart be troubled, neither let it be fearful.",
    "thought": "Calm circumstances rarely last long, yet Christ's peace can steady our hearts even while the storm outside has not yet settled.",
    "q": "Is my heart being pulled around by outside news right now, or can I return to stillness?",
    "act": "When anxiety rises today, pause for ten seconds and softly whisper, 'The Lord gives peace.'",
    "unit": 1
  },
  {
    "title": "Made in His Image",
    "ref": "Genesis 1:27",
    "query": "Genesis 1:27",
    "verse": "God created man in his own image. In God's image he created him; male and female he created them.",
    "thought": "Human worth is not decided by grades, income, or appearance. Dignity was woven into your life from the very moment you were created.",
    "q": "Have I quietly been measuring my worth by how well I perform?",
    "act": "Look in the mirror and speak one honest word of thanks to yourself instead of criticism.",
    "unit": 2
  },
  {
    "title": "Fearfully and Wonderfully Made",
    "ref": "Psalm 139:14",
    "query": "Psalm 139:14",
    "verse": "I will give thanks to you, for I am fearfully and wonderfully made. Your works are wonderful. My soul knows that very well.",
    "thought": "Each person carries a distinct temperament and pace. Knowing yourself is not self-absorption; it is learning to appreciate God's thoughtful design.",
    "q": "What trait of mine do I often dismiss even though it also carries a blessing?",
    "act": "Write down one way you differ from others that has genuinely helped someone.",
    "unit": 2
  },
  {
    "title": "Fully Known",
    "ref": "Psalm 139:1–2",
    "query": "Psalm 139:1-2",
    "verse": "Yahweh, you have searched me, and you know me. You know my sitting down and my rising up. You perceive my thoughts from afar.",
    "thought": "Before God you do not need a mask or a polished performance. To be thoroughly known and still fully welcomed is the deepest safety a heart can hold.",
    "q": "What honest feeling have I hesitated to bring to God for a long time?",
    "act": "Spend five minutes writing down how you truly feel right now, without editing or judging.",
    "unit": 2
  },
  {
    "title": "Treasure in Clay Jars",
    "ref": "2 Corinthians 4:7",
    "query": "2 Corinthians 4:7",
    "verse": "But we have this treasure in clay vessels, that the exceeding greatness of the power may be of God, and not from ourselves.",
    "thought": "Cracks and imperfections do not mean you are ruined. God delights in shining gentle strength through honest lives that feel hurt yet still keep moving forward.",
    "q": "Have I been spending too much energy trying to hide my imperfections?",
    "act": "In a trusted relationship today, honestly share one thing you are still learning.",
    "unit": 2
  },
  {
    "title": "Freedom from Praise",
    "ref": "Proverbs 27:21",
    "query": "Proverbs 27:21",
    "verse": "The crucible is for silver, and the furnace for gold; but man is refined by his praise.",
    "thought": "Praise can encourage us, yet it can also quietly become a leash. When our roots go deep into God's love, we can meet both applause and misunderstanding calmly.",
    "q": "Whose opinion has mattered so much lately that it knocked me off my rhythm?",
    "act": "Surrender one craving for approval inwardly, reminding yourself, 'I am already accepted.'",
    "unit": 2
  },
  {
    "title": "Letting Go of Comparison",
    "ref": "Galatians 6:4",
    "query": "Galatians 6:4",
    "verse": "But let each one examine his own work, and then he will have reason to boast in himself alone, and not in someone else.",
    "thought": "Comparison often breeds both insecurity and pride at once. When you pay steady attention to your own path, you become free to celebrate someone else's growth.",
    "q": "What content on my phone or in conversation most easily triggers comparison?",
    "act": "Mute or pause scrolling one page today that repeatedly pulls you into comparing yourself.",
    "unit": 2
  },
  {
    "title": "Different Gifts for Each",
    "ref": "Romans 12:6",
    "query": "Romans 12:6",
    "verse": "Having gifts differing according to the grace that was given to us.",
    "thought": "A rose does not need to grow as tall as an oak, and a stream does not need to rival the sea. Living faithfully within the measure entrusted to you holds its own beauty.",
    "q": "Whose strength have I envied while overlooking what is already in my own hands?",
    "act": "Bless a friend you admire today without putting yourself down.",
    "unit": 2
  },
  {
    "title": "His Workmanship",
    "ref": "Ephesians 2:10",
    "query": "Ephesians 2:10",
    "verse": "For we are his workmanship, created in Christ Jesus for good works, which God prepared before that we would walk in them.",
    "thought": "The original word for 'workmanship' carries the sense of a crafted piece or a poem. God did not mass-produce us carelessly; He shapes every life with intention.",
    "q": "Looking back over the past six months, what character quality is God carefully shaping in me?",
    "act": "Write down one recent uncomfortable moment that has helped you grow more mature.",
    "unit": 2
  },
  {
    "title": "No Longer Condemned",
    "ref": "Romans 8:1",
    "query": "Romans 8:1",
    "verse": "There is therefore now no condemnation to those who are in Christ Jesus.",
    "thought": "Healthy regret turns us back to a better course, while endless self-shaming only drains our strength. Receiving forgiveness lets us begin again.",
    "q": "What harsh accusation against myself do I no longer need to carry?",
    "act": "Confess one past mistake to the Lord, then write down: 'I am accepted.'",
    "unit": 2
  },
  {
    "title": "The Lord Looks at the Heart",
    "ref": "1 Samuel 16:7",
    "query": "1 Samuel 16:7",
    "verse": "For Yahweh doesn't see as man sees; for man looks at the outward appearance, but Yahweh looks at the heart.",
    "thought": "The world rushes to sort people with quick labels, yet God sees the longing, struggle, and tender motives beneath the surface.",
    "q": "Have I quickly labeled myself or someone else based only on first impressions?",
    "act": "When you meet someone today, grow curious about their story before reaching for a label.",
    "unit": 2
  },
  {
    "title": "A New Beginning in Weakness",
    "ref": "Psalm 34:18",
    "query": "Psalm 34:18",
    "verse": "Yahweh is near to those who have a broken heart, and saves those who have a crushed spirit.",
    "thought": "Feeling low is not proof that your faith has failed. Often, honesty and brokenness are the very places where we meet the Lord drawn closest.",
    "q": "If I let myself be completely honest right now, what part of my heart needs comfort most?",
    "act": "Drop the brave front for ten minutes; drink a cup of warm water or write in your journal.",
    "unit": 2
  },
  {
    "title": "A New Creation",
    "ref": "2 Corinthians 5:17",
    "query": "2 Corinthians 5:17",
    "verse": "Therefore if anyone is in Christ, he is a new creation. The old things have passed away. Behold, all things have become new.",
    "thought": "Old habits take time to shift, yet your identity has already been made new. You do not need to lock yourself inside an old chapter forever.",
    "q": "What old label do I still use as an excuse, saying, 'That's just how I am'?",
    "act": "Try one small choice today that reflects who you are becoming.",
    "unit": 2
  },
  {
    "title": "Rising Again Like an Eagle",
    "ref": "Psalm 103:5",
    "query": "Psalm 103:5",
    "verse": "He satisfies your desire with good things, so that your youth is renewed like the eagle's.",
    "thought": "Life moves through dry stretches as well as seasons of nourishment and renewal. Do not assume a quiet low tide means you will never soar again.",
    "q": "What simple good things help my heart feel genuinely nourished again?",
    "act": "Intentionally enjoy one small, real blessing today and thank God for it.",
    "unit": 2
  },
  {
    "title": "A Clear Eye",
    "ref": "Luke 11:34",
    "query": "Luke 11:34",
    "verse": "The lamp of the body is the eye. Therefore when your eye is good, your whole body is also full of light.",
    "thought": "Whatever holds our gaze gradually fills our inner life. Choosing where to rest your attention is a daily way of caring for your soul.",
    "q": "Has what occupies most of my attention lately brought light or restlessness?",
    "act": "Give the thirty minutes before sleep tonight to a printed book instead of scrolling a feed.",
    "unit": 2
  },
  {
    "title": "Tenderness Toward Yourself",
    "ref": "Proverbs 14:30",
    "query": "Proverbs 14:30",
    "verse": "The life of the body is a heart at peace, but envy rots the bones.",
    "thought": "Inner turmoil often drains us more than hard work ever does. Gently setting down envy and self-blame protects your peace and blesses those around you.",
    "q": "What quiet resentment has been draining my energy?",
    "act": "Offer a brief silent prayer of blessing for someone you have felt tempted to envy.",
    "unit": 2
  },
  {
    "title": "Still a Work in Progress",
    "ref": "Philippians 1:6",
    "query": "Philippians 1:6",
    "verse": "I am confident of this very thing, that he who began a good work in you will complete it until the day of Jesus Christ.",
    "thought": "Growth is not a timed sprint; it is a lifelong walk. You do not need to be finished today—only willing to take the next step.",
    "q": "Could I show myself a little more patience over a flaw that is still changing?",
    "act": "Write down one habit you are growing in, and recognize the small steps you have already taken.",
    "unit": 2
  },
  {
    "title": "Wonder and a Childlike Heart",
    "ref": "Matthew 18:3",
    "query": "Matthew 18:3",
    "verse": "Most certainly I tell you, unless you turn and become as little children, you will in no way enter into the Kingdom of Heaven.",
    "thought": "Children know how to depend on others and still stay open to simple wonder. Maturity is not growing cold or guarded; it is staying soft after meeting real life.",
    "q": "How long has it been since something small made me genuinely glad?",
    "act": "Notice one overlooked detail today—shadows of clouds, moving leaves, or someone's laughter.",
    "unit": 2
  },
  {
    "title": "Freedom in Christ",
    "ref": "Galatians 5:1",
    "query": "Galatians 5:1",
    "verse": "Christ has set us free for freedom! Stand firm therefore, and don't be entangled again with a yoke of bondage.",
    "thought": "Trying to please everyone, chasing perfection, or living inside others' expectations can all become unseen chains. The gospel invites us into responsible freedom.",
    "q": "Which 'I have to' is really just fear of disappointing someone?",
    "act": "Practice saying once today, gently yet clearly, 'I'm not able to take that on right now.'",
    "unit": 2
  },
  {
    "title": "Guarding Your Heart",
    "ref": "Proverbs 4:23",
    "query": "Proverbs 4:23",
    "verse": "Keep your heart with all diligence, for out of it is the wellspring of life.",
    "thought": "Your inner life is like a garden—it needs watering as well as weeding. Setting healthy boundaries is stewardship, not selfishness.",
    "q": "Which draining interaction or habit most needs a clear boundary right now?",
    "act": "Look over your schedule today and remove one unnecessary drain.",
    "unit": 2
  },
  {
    "title": "Seen by His Eyes",
    "ref": "Psalm 33:18",
    "query": "Psalm 33:18",
    "verse": "Behold, Yahweh's eye is on those who fear him, on those who hope in his loving kindness.",
    "thought": "Even when you feel unnoticed in a crowd, God still sees your effort, your honesty, and your quiet tears.",
    "q": "When nobody praises my efforts, do I grow bitter or can I still rest at peace?",
    "act": "Quietly do one small act of kindness that only you know about, and let it rest there.",
    "unit": 2
  },
  {
    "title": "Embracing Your Limits",
    "ref": "Psalm 90:12",
    "query": "Psalm 90:12",
    "verse": "So teach us to count our days, that we may gain a heart of wisdom.",
    "thought": "Time and energy are finite gifts. Admitting you cannot do everything frees you to pour your strength into the people and work that truly matter.",
    "q": "If I could focus on only two things this week, which two would I choose?",
    "act": "Cross off or postpone one task on your list that is not truly urgent.",
    "unit": 2
  },
  {
    "title": "Safe Inside Love",
    "ref": "1 John 4:18",
    "query": "1 John 4:18",
    "verse": "There is no fear in love, but perfect love casts out fear.",
    "thought": "Fear tempts us to tighten our grip and control everything, while perfect love teaches us to open our hands. You do not have to be perfect to be deeply loved.",
    "q": "What am I most afraid of losing right now?",
    "act": "Name that fear honestly in prayer, and write down one comforting truth beside it.",
    "unit": 2
  },
  {
    "title": "Rooted in Quietness",
    "ref": "Psalm 131:2",
    "query": "Psalm 131:2",
    "verse": "Surely I have stilled and quieted my soul, like a weaned child with his mother; like a weaned child is my soul within me.",
    "thought": "A weaned child no longer cries merely to get something; the mother's nearness is enough to bring calm. That is a gentle picture of spiritual maturity.",
    "q": "If my present wish does not come true right away, can I still rest in the Lord's nearness?",
    "act": "Sit quietly for three minutes repeating simply, 'Lord, I trust You.'",
    "unit": 2
  },
  {
    "title": "An Honest Mirror",
    "ref": "James 1:23–24",
    "query": "James 1:23-24",
    "verse": "For if anyone is a hearer of the word and not a doer, he is like a man looking at his natural face in a mirror; for he sees himself, and goes away, and immediately forgets what kind of man he was.",
    "thought": "Knowing yourself does not stop at glancing at a personality summary; it means carrying what you noticed into small, steady changes tomorrow.",
    "q": "What is the clearest reminder from my recent self-reflection?",
    "act": "Write one tiny action on a note and place it where you will see it tomorrow.",
    "unit": 2
  },
  {
    "title": "Dearly Loved",
    "ref": "Colossians 3:12",
    "query": "Colossians 3:12",
    "verse": "Put on therefore, as God's chosen ones, holy and beloved, a heart of compassion, kindness, lowliness, humility, and perseverance.",
    "thought": "Scripture always names who we are first—'beloved'—before inviting us to live out matching character. Grace always comes before expectation.",
    "q": "When I look at my imperfect self, am I willing to begin with compassion and kindness?",
    "act": "End your day tonight with one gentle sentence written as if to a close friend.",
    "unit": 2
  },
  {
    "title": "Breathing in Belonging",
    "ref": "John 1:12",
    "query": "John 1:12",
    "verse": "But as many as received him, to them he gave the right to become God's children, to those who believe in his name.",
    "thought": "Being a child of God is where true belonging begins. You do not need to earn a ticket through performance; the door is already open to anyone coming home.",
    "q": "What feelings rise up right now when I hear the words 'child of God'?",
    "act": "Write down three honest traits about yourself, and beneath them add: 'Beloved child of God.'",
    "unit": 2
  },
  {
    "title": "Living Sincerely",
    "ref": "Psalm 51:6",
    "query": "Psalm 51:6",
    "verse": "Behold, you desire truth in the inward parts. You teach me wisdom in the inmost place.",
    "thought": "God is not impressed by polished spiritual phrases; He delights when we speak from the heart. Honesty with yourself is the soil where wisdom takes root.",
    "q": "Have I said things lately in prayer or conversation that did not match my real heart?",
    "act": "Share one gentle, honest feeling today in a safe relationship.",
    "unit": 2
  },
  {
    "title": "Walking Your Own Pace",
    "ref": "Hebrews 12:1",
    "query": "Hebrews 12:1",
    "verse": "Therefore let us also, seeing we are surrounded by so great a cloud of witnesses, lay aside every weight and the sin which so easily entangles us, and let us run with perseverance the race that is set before us.",
    "thought": "Everyone's course has a different length and slope. Set aside unnecessary baggage and move forward at the pace meant for you.",
    "q": "What extra weight am I carrying that does not belong to this leg of my journey?",
    "act": "Clear your desk or phone screen and remove one item that distracts or irritates you.",
    "unit": 2
  },
  {
    "title": "Tenderly Remembered",
    "ref": "Isaiah 43:1",
    "query": "Isaiah 43:1",
    "verse": "Don't be afraid, for I have redeemed you. I have called you by your name. You are mine.",
    "thought": "In a crowded, hurried world, you are never just a number. The Maker of heaven and earth knows your name and treasures your presence.",
    "q": "In which situation do I most need to hear the words 'Don't be afraid' right now?",
    "act": "Write your name at the top of a page, and next to it write: 'Remembered and cherished.'",
    "unit": 2
  },
  {
    "title": "Asking for a Wise Heart",
    "ref": "James 1:5",
    "query": "James 1:5",
    "verse": "But if any of you lacks wisdom, let him ask of God, who gives to all liberally and without reproach, and it will be given to him.",
    "thought": "Admitting you do not know is nothing to be ashamed of. God never laughs at our confusion; He delights to offer discernment in response to honest questions.",
    "q": "Which decision feels foggy right now and most needs God's wisdom?",
    "act": "Write down the two questions that puzzle you most in this decision, and pray over them.",
    "unit": 3
  },
  {
    "title": "The Beginning of Wisdom",
    "ref": "Proverbs 9:10",
    "query": "Proverbs 9:10",
    "verse": "The fear of Yahweh is the beginning of wisdom. The knowledge of the Holy One is understanding.",
    "thought": "True wisdom is more than weighing pros and cons; it is choosing without forgetting the true source of life and holding Him in reverence.",
    "q": "When I make a choice, do I ask first 'What benefits me most?' or 'What is most faithful to truth?'",
    "act": "Before one choice today, pause and ask: 'Will this draw me closer to love and honesty?'",
    "unit": 3
  },
  {
    "title": "Safety in Many Counselors",
    "ref": "Proverbs 15:22",
    "query": "Proverbs 15:22",
    "verse": "Where there is no counsel, plans fail; but in a multitude of counselors they are established.",
    "thought": "Independent thinking is valuable, yet alone we easily miss our blind spots. Hearing wise viewpoints from different angles can save us from needless detours.",
    "q": "What matter have I been working out strictly alone that I could talk through with someone?",
    "act": "Reach out to a mature, trustworthy friend or mentor and ask for their perspective on one issue.",
    "unit": 3
  },
  {
    "title": "Testing Everything Calmly",
    "ref": "1 Thessalonians 5:21",
    "query": "1 Thessalonians 5:21",
    "verse": "Test all things, and hold firmly that which is good.",
    "thought": "An age flooded with information calls for discernment: neither swallowing everything blindly nor turning cynical, but checking calmly and keeping what is truly good.",
    "q": "Which recent news item or piece of advice stirred anxiety or agreement before I verified it?",
    "act": "Before forwarding any message today, pause ten seconds to check its source and context.",
    "unit": 3
  },
  {
    "title": "Discerning Seasons and Timing",
    "ref": "Ecclesiastes 3:1",
    "query": "Ecclesiastes 3:1",
    "verse": "For everything there is a season, and a time for every purpose under heaven.",
    "thought": "Some things are not going wrong—their season has simply not arrived. Some chapters call for planting, while others call for quiet waiting or harvest.",
    "q": "Does my life right now feel more like a season of planting, pruning, or harvest?",
    "act": "Welcome the rhythm of this season rather than judging it by the standards of another.",
    "unit": 3
  },
  {
    "title": "A Word Fitly Spoken",
    "ref": "Proverbs 25:11",
    "query": "Proverbs 25:11",
    "verse": "A word fitly spoken is like apples of gold in settings of silver.",
    "thought": "Even true words can wound if spoken at the wrong moment or in the wrong tone. Wisdom knows not only what to say, but when and how to say it.",
    "q": "What point I have wanted to raise with someone needs a kinder way of being expressed?",
    "act": "In one conversation today, offer an affirmation before sharing your viewpoint.",
    "unit": 3
  },
  {
    "title": "Examining Our Motives",
    "ref": "Proverbs 16:2",
    "query": "Proverbs 16:2",
    "verse": "All the ways of a man are clean in his own eyes, but Yahweh weighs the motives.",
    "thought": "Nothing comes easier than justifying our own choices. Setting aside time to reflect helps us uncover the real motives underneath our actions.",
    "q": "In something I recently pushed hard for, how much came from love and how much from pride?",
    "act": "After any disagreement, pause and ask yourself what you were truly afraid of in that moment.",
    "unit": 3
  },
  {
    "title": "Watching the Next Step",
    "ref": "Proverbs 4:26",
    "query": "Proverbs 4:26",
    "verse": "Make the path of your feet level. Let all of your ways be established.",
    "thought": "Big goals have to become concrete steps in front of us. Walking steadily each day brings more lasting change than endlessly sketching a perfect blueprint.",
    "q": "Have my recent plans reached too far ahead while overlooking the very first step?",
    "act": "Break one long-delayed task into a first step you can finish in twenty minutes.",
    "unit": 3
  },
  {
    "title": "Wisdom from Above",
    "ref": "James 3:17",
    "query": "James 3:17",
    "verse": "But the wisdom that is from above is first pure, then peaceful, gentle, reasonable, full of mercy and good fruits, without partiality, and without hypocrisy.",
    "thought": "You can tell true wisdom by the fruit it bears: does it cultivate peace, mercy, and sincerity, or does it merely stir up division?",
    "q": "Has an opinion I hold tightly brought more peace or more anxiety to those around me?",
    "act": "During a disagreement today, summarize the other person's viewpoint to show you heard them.",
    "unit": 3
  },
  {
    "title": "Beyond First Appearances",
    "ref": "John 7:24",
    "query": "John 7:24",
    "verse": "Don't judge according to appearance, but judge righteous judgment.",
    "thought": "Surface right and wrong often hide a complicated story. Fair discernment slows down long enough to hear the whole picture before judging.",
    "q": "Whose recent actions might I have judged after seeing only the tip of the iceberg?",
    "act": "Ask yourself once today: 'If I stood in their shoes, what might I have done?'",
    "unit": 3
  },
  {
    "title": "A Gentle Answer",
    "ref": "Proverbs 15:1",
    "query": "Proverbs 15:1",
    "verse": "A gentle answer turns away wrath, but a harsh word stirs up anger.",
    "thought": "Throwing fuel on a fire hurts everyone in the room. Intentionally slowing your pace and lowering your voice takes both wisdom and courage.",
    "q": "When I feel offended, what is the very first reaction that usually spills out?",
    "act": "The next time you feel urged to snap back, count to five quietly and take a breath first.",
    "unit": 3
  },
  {
    "title": "Better Than Gold",
    "ref": "Proverbs 16:16",
    "query": "Proverbs 16:16",
    "verse": "How much better it is to get wisdom than gold! Yes, to get understanding is to be chosen rather than silver.",
    "thought": "Money can buy convenience, yet it cannot buy clear judgment, steady relationships, or peace at night. Investing in inner wisdom is always worth it.",
    "q": "What small stretch of time this week can I invest in learning that deepens wisdom?",
    "act": "Read ten pages of a thoughtful book or explore the background of a Scripture passage.",
    "unit": 3
  },
  {
    "title": "Pausing Before Deciding",
    "ref": "Proverbs 19:2",
    "query": "Proverbs 19:2",
    "verse": "It isn't good to have zeal without knowledge, nor being hasty with one's feet and missing the way.",
    "thought": "Impulsiveness is often fueled by anxiety or the fear of missing out. Giving big decisions a cooling-off window helps us see more clearly.",
    "q": "Have I been tempted lately to rush past reflection and counsel just to settle something quickly?",
    "act": "When a non-urgent major request comes in, practice replying: 'Let me sleep on it and get back to you tomorrow.'",
    "unit": 3
  },
  {
    "title": "Seeing Trouble Ahead",
    "ref": "Proverbs 22:3",
    "query": "Proverbs 22:3",
    "verse": "A prudent man sees danger and hides himself, but the simple pass on and suffer for it.",
    "thought": "Faith is not recklessness. Watching for risks, preparing ahead, and adjusting early are all expressions of wise stewardship.",
    "q": "In my current plans or finances, what small risk is worth guarding against early?",
    "act": "Spend ten minutes reviewing one key schedule, backup, or budget to close a gap.",
    "unit": 3
  },
  {
    "title": "Wise and Gentle",
    "ref": "Matthew 10:16",
    "query": "Matthew 10:16",
    "verse": "Therefore be wise as serpents and harmless as doves.",
    "thought": "Kindness does not mean leaving yourself defenseless, and alertness need not turn into cynicism. Maturity sees human complexity clearly while still choosing sincerity.",
    "q": "In relationships, do I lean more toward guarding myself too tightly or trusting without boundaries?",
    "act": "Think through a specific way to bring both warmth and healthy boundaries to one relationship.",
    "unit": 3
  },
  {
    "title": "Restraining Your Words",
    "ref": "Proverbs 10:19",
    "query": "Proverbs 10:19",
    "verse": "In the multitude of words there is no lack of disobedience, but he who restrains his lips does wisely.",
    "thought": "Silence is not coldness; sometimes it keeps us from saying something we would regret later. Breathing room gives conversation greater weight.",
    "q": "In what settings am I most likely to talk too much and end up regretting a remark?",
    "act": "In a meeting or gathering today, try speaking a little less and listening a little longer.",
    "unit": 3
  },
  {
    "title": "Listening to Correction",
    "ref": "Proverbs 15:31",
    "query": "Proverbs 15:31",
    "verse": "The ear that listens to reproof lives, and will be at home among the wise.",
    "thought": "No one enjoys being corrected, yet sincere, constructive feedback is often the most precious gift for revealing our blind spots.",
    "q": "Was there a recent comment that stung a little yet may hold a kernel of truth?",
    "act": "Thank someone who offered you honest counsel, or revisit their words thoughtfully.",
    "unit": 3
  },
  {
    "title": "Thinking on What Is True",
    "ref": "Philippians 4:8",
    "query": "Philippians 4:8",
    "verse": "Whatever things are true, whatever things are honorable, whatever things are just, whatever things are pure, whatever things are lovely, whatever things are of good report: if there is any virtue and if there is any praise, think about these things.",
    "thought": "What fills our minds colors the tone of our hearts. Turning intentionally toward truth and goodness is not ignoring hardship; it builds strength to keep going.",
    "q": "Today, has my mind replayed mostly worries and complaints, or gratitude and truth?",
    "act": "Write down two small things that are true, lovely, and worth giving thanks for.",
    "unit": 3
  },
  {
    "title": "Looking Up in the Fog",
    "ref": "Psalm 25:4–5",
    "query": "Psalm 25:4-5",
    "verse": "Show me your ways, Yahweh. Teach me your paths. Guide me in your truth, and teach me, for you are the God of my salvation.",
    "thought": "Prayer is not asking God to fill in a multiple-choice sheet for us; it is tuning our hearts to hear His truthful guidance.",
    "q": "If God leads down a path different from my own plan, am I willing to listen?",
    "act": "Add one line to your prayers today: 'Lord, let my choices draw closer to Your heart.'",
    "unit": 3
  },
  {
    "title": "Knowing What Matters Most",
    "ref": "Philippians 1:9–10",
    "query": "Philippians 1:9-10",
    "verse": "This I pray, that your love may abound yet more and more in knowledge and all discernment, so that you may approve the things that are excellent.",
    "thought": "Love needs knowledge and insight to tell the difference between what is merely good and what is wisest and most life-giving right now.",
    "q": "Have I been spending lots of energy on things that seem fine yet are not truly essential?",
    "act": "Decline one distracting side task today and give full focus to what matters most.",
    "unit": 3
  },
  {
    "title": "Clarity Through Self-Control",
    "ref": "2 Peter 1:5–6",
    "query": "2 Peter 1:5-6",
    "verse": "In your knowledge add self-control; and in self-control add perseverance.",
    "thought": "No matter how much we know, life drifts out of balance without self-control. Restraint is not suppression; it guards deeper freedom and peace.",
    "q": "Which habit—scrolling, staying up late, spending, or anger—most needs gentle restraint?",
    "act": "Set one clear, modest limit on that habit today and keep it kindly.",
    "unit": 3
  },
  {
    "title": "Hearing One Another Clearly",
    "ref": "Proverbs 18:13",
    "query": "Proverbs 18:13",
    "verse": "He who answers before he hears, that is folly and shame to him.",
    "thought": "Rushing in with advice often leaves people feeling unheard. Checking that you truly understand what someone meant is deeply respectful wisdom.",
    "q": "Do I often start preparing my rebuttal or fix while the other person is still halfway through?",
    "act": "In a conversation today, ask once: 'I hear you saying... did I understand you right?'",
    "unit": 3
  },
  {
    "title": "Wisdom from Those Before Us",
    "ref": "Deuteronomy 32:7",
    "query": "Deuteronomy 32:7",
    "verse": "Remember the days of old. Consider the years of many generations. Ask your father, and he will show you; your elders, and they will tell you.",
    "thought": "We do not have to relive every mistake of earlier generations. Humbly asking someone who has walked a similar road saves us much lonely stumbling.",
    "q": "Whose story among the elders in my life have I never paused to truly hear?",
    "act": "Send a greeting soon to an older friend or relative, or ask about a lesson from their past.",
    "unit": 3
  },
  {
    "title": "Caring for Your Body",
    "ref": "1 Corinthians 6:19",
    "query": "1 Corinthians 6:19",
    "verse": "Or don't you know that your body is a temple of the Holy Spirit who is in you, whom you have from God?",
    "thought": "Clear thinking and devoted faith both dwell in a living body. Nourishing food, movement, water, and timely sleep are deeply practical wisdom.",
    "q": "What signals is my body giving lately that ask for gentler care?",
    "act": "Drink two extra glasses of warm water today, or stand up and stretch for ten minutes.",
    "unit": 3
  },
  {
    "title": "Unshaken by Rumors",
    "ref": "Proverbs 14:15",
    "query": "Proverbs 14:15",
    "verse": "A simple man believes everything, but the prudent man carefully considers his ways.",
    "thought": "Emotional headlines are designed to steal steady judgment. True prudence refuses to catch the crowd's panic and instead checks facts step by step.",
    "q": "Which group chats or news feeds most often stir unnecessary alarm in me?",
    "act": "Mute one notification or group that regularly spreads unverified anxiety.",
    "unit": 3
  },
  {
    "title": "Space to Ponder",
    "ref": "Psalm 1:2",
    "query": "Psalm 1:2",
    "verse": "Blessed is the one whose delight is in Yahweh's law, and who meditates on his law day and night.",
    "thought": "The Hebrew word for 'meditate' pictures quietly turning something over again and again. Truth needs time to digest before it settles into our choices.",
    "q": "Which verse or wise saying am I willing to turn over slowly today?",
    "act": "Pick one verse that spoke to you today and reread it at midday and again in the evening.",
    "unit": 3
  },
  {
    "title": "Knowing Your True Treasure",
    "ref": "Matthew 6:21",
    "query": "Matthew 6:21",
    "verse": "For where your treasure is, there your heart will be also.",
    "thought": "Look at where you most readily spend time and money, and you will see what your heart truly prizes. Facing that honestly realigns our path.",
    "q": "What do my hours and spending from this past week honestly reveal that I value?",
    "act": "Review the three biggest time drains of your week and notice whether they match your values.",
    "unit": 3
  },
  {
    "title": "Restoring with Gentleness",
    "ref": "Galatians 6:1",
    "query": "Galatians 6:1",
    "verse": "Brothers, even if a man is caught in some fault, you who are spiritual must restore such a one in a spirit of gentleness, looking to yourself so that you also aren't tempted.",
    "thought": "Correcting someone is never about climbing onto moral high ground; it is about walking back to safety together. Gentleness and humility must walk hand in hand.",
    "q": "If I were the one drifting off course someday, how would I hope someone reminds me?",
    "act": "Handle one small friction today in the exact tone you would wish to receive.",
    "unit": 3
  },
  {
    "title": "Knowing When to Let Go",
    "ref": "Ecclesiastes 3:6",
    "query": "Ecclesiastes 3:6",
    "verse": "A time to search, and a time to give up as lost; a time to keep, and a time to cast away.",
    "thought": "Perseverance is a virtue, yet knowing when to release a wrong direction or an outdated expectation takes just as much wisdom and courage.",
    "q": "What attachment that no longer serves any purpose am I still forcing myself to hold?",
    "act": "Write down what fresh space would open in your life if you set that one thing down.",
    "unit": 3
  },
  {
    "title": "Truth Over Impulse",
    "ref": "Ephesians 4:26–27",
    "query": "Ephesians 4:26-27",
    "verse": "Be angry, and don't sin. Don't let the sun go down on your wrath, and don't give place to the devil.",
    "thought": "Emotions are signals, not commands. Give yourself room to acknowledge anger without letting it steer your choices or linger through the night.",
    "q": "Is there any unresolved frustration right now that I should sort through before sleep?",
    "act": "Write down why you feel angry and the boundary you truly need so it does not quietly pile up.",
    "unit": 3
  },
  {
    "title": "A Steady Foundation",
    "ref": "Matthew 7:24",
    "query": "Matthew 7:24",
    "verse": "Everyone therefore who hears these words of mine and does them, I will liken him to a wise man who built his house on a rock.",
    "thought": "Rain, floods, and winds eventually arrive. The small daily habits practiced on quiet days become the rock that holds life steady when storms roll in.",
    "q": "What steady five-minute habit could help lay a stronger foundation for my life?",
    "act": "Choose a set time tomorrow morning for Scripture or quiet stillness, and set an alarm for it.",
    "unit": 3
  },
  {
    "unit": 4,
    "title": "Trusting When You Cannot See",
    "ref": "Hebrews 11:1",
    "query": "Hebrews 11:1",
    "verse": "Now faith is assurance of things hoped for, proof of things not seen.",
    "thought": "Faith is not blindly ignoring reality; it is believing, even before you see the outcome, that a good Lord is still at work and preparing the way.",
    "q": "What situation without a clear outcome yet is testing my patience and faith the most right now?",
    "act": "Pray about this uncertain matter and say, \"I choose to keep trusting it to You.\""
  },
  {
    "unit": 4,
    "title": "Don't Be Afraid, Only Believe",
    "ref": "Mark 5:36",
    "query": "Mark 5:36",
    "verse": "Jesus, hearing the word spoken, said to the ruler of the synagogue, \"Don't be afraid, only believe.\"",
    "thought": "Bad news always grabs our attention first, yet fear does not deserve the final word. Save your listening ear for a steadier promise.",
    "q": "What worrying piece of news has been amplifying my fears lately?",
    "act": "Write down three facts that remain solid and steady behind that piece of bad news."
  },
  {
    "unit": 4,
    "title": "Taking the First Step",
    "ref": "Joshua 1:9",
    "query": "Joshua 1:9",
    "verse": "Haven't I commanded you? Be strong and courageous. Don't be afraid. Don't be dismayed, for the LORD your God is with you wherever you go.",
    "thought": "Courage is not the absence of fear; it is facing the unknown with a racing heart, yet knowing you are not going alone.",
    "q": "What step have I been putting off for a long time simply because I am afraid of failing?",
    "act": "Spend fifteen minutes today taking the very first small action on that challenge."
  },
  {
    "unit": 4,
    "title": "He Cares for the Birds",
    "ref": "Matthew 6:26",
    "query": "Matthew 6:26",
    "verse": "See the birds of the sky, that they don't sow, neither do they reap, nor gather into barns. Your heavenly Father feeds them. Aren't you of much more value than they?",
    "thought": "Of course we need to plan and work responsibly, yet we don't have to be driven by fear and forget that we are cherished children of our heavenly Father.",
    "q": "Has my anxiety about the future or finances started stealing my peace in the present moment?",
    "act": "Step outside or look out a window at the sky for two minutes, reminding yourself that you are cared for too."
  },
  {
    "unit": 4,
    "title": "Just for Today",
    "ref": "Matthew 6:34",
    "query": "Matthew 6:34",
    "verse": "Therefore don't be anxious for tomorrow, for tomorrow will be anxious for itself. Each day has enough trouble of its own.",
    "thought": "Borrowing tomorrow's worries cannot solve tomorrow's problems, yet it drains all of today's strength. Taking one day well at a time is already enough.",
    "q": "What \"worst-case scenario that hasn't even happened yet\" am I borrowing trouble over today?",
    "act": "Tell yourself, \"That belongs to tomorrow. Today, I will simply do the one thing in front of me.\""
  },
  {
    "unit": 4,
    "title": "The Way of Full Surrender",
    "ref": "Psalm 37:5",
    "query": "Psalm 37:5",
    "verse": "Commit your way to the LORD. Trust also in him, and he will bring it to pass.",
    "thought": "The original word for \"commit\" pictures rolling a heavy load onto someone else's shoulders. Once you have done your part, hand the outcome to a Lord wiser than you.",
    "q": "What part have I already done my best on, yet I am still anxiously replaying the outcome in my mind?",
    "act": "Make two columns—\"What I can do\" and \"What I entrust to God\"—and focus on the first."
  },
  {
    "unit": 4,
    "title": "God Is Our Refuge",
    "ref": "Psalm 46:1",
    "query": "Psalm 46:1",
    "verse": "God is our refuge and strength, a very present help in trouble.",
    "thought": "A refuge is not a distant castle out of reach; it is a steady shelter you can turn into right this moment to catch your breath.",
    "q": "When something unexpected hits, where do I instinctively run first?",
    "act": "If sudden stress comes up today, pause for thirty seconds of quiet prayer before you respond."
  },
  {
    "unit": 4,
    "title": "An Anchor of Trust",
    "ref": "Psalm 62:8",
    "query": "Psalm 62:8",
    "verse": "Trust in him at all times, you people. Pour out your heart before him. God is a refuge for us.",
    "thought": "Pouring out your heart means you don't need to be polite or pretend to stay calm. Empty your worries out like water, and your heart will have room to breathe again.",
    "q": "What have I been keeping bottled up lately that I haven't told anyone?",
    "act": "Write candidly in your journal about your most honest worry or hurt right now."
  },
  {
    "unit": 4,
    "title": "A Song in the Night",
    "ref": "Psalm 42:8",
    "query": "Psalm 42:8",
    "verse": "The LORD will command his loving kindness in the daytime. In the night his song shall be with me: a prayer to the God of my life.",
    "thought": "Grace is easy to spot in the daytime, while the night tests our trust. Even when you cannot see the sun, His steadfast love has not disappeared.",
    "q": "What difficult season of night taught me something I could never have learned otherwise?",
    "act": "Before sleeping tonight, softly thank God for one small grace that was still present today."
  },
  {
    "unit": 4,
    "title": "No Fear in the Dark",
    "ref": "Psalm 27:1",
    "query": "Psalm 27:1",
    "verse": "The LORD is my light and my salvation. Whom shall I fear? The LORD is the strength of my life. Of whom shall I be afraid?",
    "thought": "Fear loves to hide in vagueness and guesswork. When you let the light of truth shine in, many imagined monsters turn out to be much smaller than they seemed.",
    "q": "If I write down exactly what I am afraid of right now, how likely is it actually to happen?",
    "act": "List one concrete, small step you can take to prepare for that concern."
  },
  {
    "unit": 4,
    "title": "Unshaken by Feelings",
    "ref": "Psalm 56:3",
    "query": "Psalm 56:3",
    "verse": "When I am afraid, I will put my trust in you.",
    "thought": "This psalm doesn't say, \"Trust God and you will never feel afraid.\" It honestly admits, \"I do get afraid—and when I am, I choose to trust.\"",
    "q": "How can I gently remind myself of truth when my heart starts racing or panic creeps in?",
    "act": "Save the line \"When I am afraid, I will put my trust in You\" in a note on your phone."
  },
  {
    "unit": 4,
    "title": "Pillar of Cloud and Fire",
    "ref": "Exodus 13:21",
    "query": "Exodus 13:21",
    "verse": "The LORD went before them by day in a pillar of cloud to lead them on their way, and by night in a pillar of fire to give them light, so that they could go by day and by night.",
    "thought": "Guidance in the wilderness moved one day at a time—God didn't hand out a forty-year map all at once. His presence today is enough for today.",
    "q": "Am I hesitating to take the step right in front of me simply because I can't see the blueprint three years ahead?",
    "act": "Focus on one clear, small step for the next seven days and carry it out faithfully."
  },
  {
    "unit": 4,
    "title": "Strength in Quietness",
    "ref": "Isaiah 30:15",
    "query": "Isaiah 30:15",
    "verse": "In returning and rest you will be saved. In quietness and in confidence will be your strength.",
    "thought": "Frantic busyness often tricks us into feeling productive, yet calm focus and quiet trust are where true strength lives.",
    "q": "What task am I doubling down on frantically today out of panic rather than clarity?",
    "act": "Step away for five minutes, breathe deeply to let your mind cool down, and then decide what comes first."
  },
  {
    "unit": 4,
    "title": "Calm in the Storm",
    "ref": "Mark 4:39–40",
    "query": "Mark 4:39-40",
    "verse": "Jesus awoke, and rebuked the wind, and said to the sea, \"Peace! Be still!\" The wind ceased and there was a great calm.",
    "thought": "Even when the Lord seems to be \"asleep,\" He is still in the very same boat—He has never abandoned us in the waves.",
    "q": "In the middle of what feels chaotic right now, how can I remind myself that the Lord is in this boat too?",
    "act": "Pray over one unsettling situation today: \"Lord, please speak Your peace here.\""
  },
  {
    "unit": 4,
    "title": "Working Together for Good",
    "ref": "Romans 8:28",
    "query": "Romans 8:28",
    "verse": "We know that all things work together for good for those who love God.",
    "thought": "This does not mean every painful event is good in itself; it means trusting that the Lord can weave meaning and purpose even out of broken pieces.",
    "q": "Looking back at a setback from five or ten years ago, did it unexpectedly open a new door or turn things around?",
    "act": "Write down one experience that felt terrible at the time yet later helped you grow."
  },
  {
    "unit": 4,
    "title": "Never Forsaken",
    "ref": "Deuteronomy 31:8",
    "query": "Deuteronomy 31:8",
    "verse": "The LORD himself is who goes before you. He will be with you. He will not fail you nor forsake you. Don't be afraid. Don't be dismayed.",
    "thought": "When stepping into unfamiliar territory, a new role, or a season of goodbye, the deepest reassurance isn't whether the road will be smooth—it's who is walking with you.",
    "q": "In the change ahead of me, what part makes me feel most alone?",
    "act": "Reach out to a trusted friend and share how you honestly feel about this change."
  },
  {
    "unit": 4,
    "title": "A Way in the Wilderness",
    "ref": "Isaiah 43:19",
    "query": "Isaiah 43:19",
    "verse": "Behold, I will do a new thing. It springs out now. Don't you know it? I will even make a way in the wilderness, and rivers in the desert.",
    "thought": "Where we see dead ends and dry ground, God can still open paths we haven't imagined yet. Keep a soft and open heart.",
    "q": "Have I decided too early that a certain relationship or situation has \"zero chance of turning around\"?",
    "act": "Give one more minute of hopeful prayer today to something you were almost ready to give up on."
  },
  {
    "unit": 4,
    "title": "Planted by the Water",
    "ref": "Jeremiah 17:7–8",
    "query": "Jeremiah 17:7-8",
    "verse": "Blessed is the man who trusts in the LORD, and whose confidence is in the LORD. For he will be as a tree planted by the waters, who spreads out its roots by the river, and will not fear when heat comes.",
    "thought": "Deep roots do not panic when a sudden drought arrives. Each small act of daily trust quietly grows steady roots out of sight.",
    "q": "Which habits lately have deepened my roots, and which ones leave me easily blown around?",
    "act": "Trade ten minutes of anxious news scrolling today for quietly reading a psalm."
  },
  {
    "unit": 4,
    "title": "He Never Slumbers",
    "ref": "Psalm 121:3–4",
    "query": "Psalm 121:3-4",
    "verse": "He will not allow your foot to be moved. He who keeps you will not slumber. Behold, he who keeps Israel will neither slumber nor sleep.",
    "thought": "People grow tired, miss details, and hit limits; the God who guards your life never drifts off. You can safely hand the night over to Him.",
    "q": "What responsibilities do I secretly act as if \"everything would collapse without me\"?",
    "act": "Try letting someone else share one small responsibility today, or peacefully leave it until tomorrow."
  },
  {
    "unit": 4,
    "title": "The Prayer of Trust",
    "ref": "Philippians 4:6–7",
    "query": "Philippians 4:6-7",
    "verse": "In nothing be anxious, but in everything, by prayer and petition with thanksgiving, let your requests be made known to God. And the peace of God, which surpasses all understanding, will guard your hearts and your thoughts in Christ Jesus.",
    "thought": "Turning worry into specific prayer—and adding gratitude—switches your heart from the panic channel back to the channel of trust.",
    "q": "Right now, what is one worry I most want to tell God, and one thing I want to thank Him for?",
    "act": "Write a three-line prayer: \"I am worried about... Yet I thank You for... Please lead me in...\""
  },
  {
    "unit": 4,
    "title": "More Than We Can Imagine",
    "ref": "Ephesians 3:20",
    "query": "Ephesians 3:20",
    "verse": "Now to him who is able to do exceedingly abundantly above all that we ask or think, according to the power that works in us.",
    "thought": "Our imagination is often boxed in by past experience. Stay grounded, yet still leave room for grace to surprise you.",
    "q": "Have I shrunk my hopes and prayers out of fear of being disappointed?",
    "act": "Honestly tell God what you long for in one situation that feels stuck or difficult."
  },
  {
    "unit": 4,
    "title": "Faithfulness to the Skies",
    "ref": "Psalm 36:5",
    "query": "Psalm 36:5",
    "verse": "Your loving kindness, LORD, is in the heavens. Your faithfulness reaches to the skies.",
    "thought": "Weather shifts between sun and storm, and human moods rise and fall, yet God's faithfulness and gentleness remain steady.",
    "q": "Over the past year, when was a moment I clearly felt caught and held up?",
    "act": "Record that moment in your journal as a memory of faith to revisit later."
  },
  {
    "unit": 4,
    "title": "Bold in the Lord",
    "ref": "Hebrews 13:6",
    "query": "Hebrews 13:6",
    "verse": "So that with good courage we say, \"The Lord is my helper. I will not fear. What can man do to me?\"",
    "thought": "Sometimes what we truly fear is someone else's frown or opinion. When you know who really stands behind you, you can walk forward upright and gently.",
    "q": "Whose criticism have I been fearing lately, holding me back from doing what is right?",
    "act": "Gather your courage and complete one small thing you know is right but have hesitated to do."
  },
  {
    "unit": 4,
    "title": "Walking on the Water",
    "ref": "Matthew 14:29",
    "query": "Matthew 14:29",
    "verse": "He said, \"Come!\" Peter stepped down from the boat and walked on the waters to come to Jesus.",
    "thought": "Peter began to sink when he fixed his eyes on the wind and waves—yet at least he dared to step over the edge of the boat. Falling is okay; just remember you can always reach out.",
    "q": "What kind of storm pulls my focus away fastest and makes me forget my original purpose?",
    "act": "Rewrite the original \"why\" behind something important you are pursuing right now."
  },
  {
    "unit": 4,
    "title": "Not Your Battle Alone",
    "ref": "2 Chronicles 20:15",
    "query": "2 Chronicles 20:15",
    "verse": "Don't be afraid, and don't be dismayed by reason of this great multitude; for the battle is not yours, but God's.",
    "thought": "Many things were never meant to be carried by one pair of shoulders alone. Letting go of the illusion that you must do it all restores your freedom.",
    "q": "Which battle has left me exhausted because it is actually time to open my hands and surrender it?",
    "act": "Share this burden with a trusted friend or mentor and ask them to pray with you."
  },
  {
    "unit": 4,
    "title": "His Ways Are Higher",
    "ref": "Isaiah 55:8–9",
    "query": "Isaiah 55:8-9",
    "verse": "\"For my thoughts are not your thoughts, and your ways are not my ways,\" says the LORD. \"For as the heavens are higher than the earth, so are my ways higher than your ways.\"",
    "thought": "What makes no sense today will not necessarily remain unanswered forever. Admitting our view is limited teaches us humility and trust toward the unknown.",
    "q": "What past event only began to make sense to me long after it happened?",
    "act": "About one situation you can't figure out yet, practice saying, \"I don't know right now, and I'll leave that space open.\""
  },
  {
    "unit": 4,
    "title": "He Knows My Way",
    "ref": "Job 23:10",
    "query": "Job 23:10",
    "verse": "But he knows the way that I take. When he has tried me, I will come out like gold.",
    "thought": "Even when you cannot see any light at all and wonder why you are on this road, the Creator still knows exactly where you stand.",
    "q": "If I am still seen even when I cannot see, what comfort does that bring me today?",
    "act": "Sit quietly for three minutes and simply thank God for understanding the feelings you struggle to explain to others."
  },
  {
    "unit": 4,
    "title": "The Shield of Faith",
    "ref": "Ephesians 6:16",
    "query": "Ephesians 6:16",
    "verse": "Above all, taking up the shield of faith, with which you will be able to quench all the fiery darts of the evil one.",
    "thought": "Self-doubt and accusation fly in like sudden flaming arrows. Steady faith shields your heart from the lies that whisper, \"I'm not good enough; everything is ruined.\"",
    "q": "What negative thought has been popping up repeatedly in my mind lately?",
    "act": "Write that negative thought down, and next to it write one honest, balanced truth."
  },
  {
    "unit": 4,
    "title": "Waiting With Patient Courage",
    "ref": "Psalm 27:14",
    "query": "Psalm 27:14",
    "verse": "Wait for the LORD. Be strong, and let your heart take courage. Yes, wait for the LORD.",
    "thought": "Waiting is rarely passive; it trains the heart not to trade lasting wisdom for a rushed compromise and temporary relief.",
    "q": "What matter have I been tempted to solve with a shortcut when it truly calls for patient waiting?",
    "act": "Ease the urgent pressure you're putting on this matter and simply do today's faithful preparation."
  },
  {
    "unit": 4,
    "title": "Always With You",
    "ref": "Matthew 28:20",
    "query": "Matthew 28:20",
    "verse": "Behold, I am with you always, even to the end of the age.",
    "thought": "This was one of Jesus' final promises to His disciples on earth: wherever the future leads, His presence has no expiration date.",
    "q": "When I picture the Lord still walking beside me a year from now, no matter what comes, how does my heart feel?",
    "act": "Write \"You are with me always\" at the end of your journal page as a reminder for this season."
  },
  {
    "unit": 5,
    "title": "Forgive as You Are Forgiven",
    "ref": "Ephesians 4:32",
    "query": "Ephesians 4:32",
    "verse": "And be kind to one another, tender hearted, forgiving each other, just as God also in Christ forgave you.",
    "thought": "Forgiveness does not mean pretending you weren't hurt or erasing healthy boundaries; it means laying down bitterness before it keeps eating away at your own heart.",
    "q": "What old wound feels hard to release, and am I ready to pray simply to become willing to forgive?",
    "act": "If you aren't ready to forgive fully yet, start with an honest prayer: \"Lord, please heal my hurt.\""
  },
  {
    "unit": 5,
    "title": "Love Keeps No Score",
    "ref": "1 Corinthians 13:5",
    "query": "1 Corinthians 13:5",
    "verse": "It doesn't behave itself inappropriately, doesn't seek its own way, is not provoked, takes no account of evil.",
    "thought": "Rehashing old wrongs traps a relationship in the past. Healthy love does not excuse ongoing harm; rather, through honesty and repentance, it gives each other a fresh page.",
    "q": "In a close relationship, do I quietly keep a mental ledger of the other person's faults?",
    "act": "Choose one minor mistake that has already been talked through, and practice not bringing it up again today."
  },
  {
    "unit": 5,
    "title": "Love Covers Many Wrongs",
    "ref": "1 Peter 4:8",
    "query": "1 Peter 4:8",
    "verse": "And above all things be earnest in your love among yourselves, for love covers a multitude of sins.",
    "thought": "Love never covers up real abuse or wrongdoing, yet over minor flaws and honest mistakes it leaves room for grace—refusing to turn every misunderstanding into a war.",
    "q": "Whose small slip-up lately could I graciously let go with a gentle smile?",
    "act": "When a family member or coworker makes a tiny oversight today, choose a considerate response."
  },
  {
    "unit": 5,
    "title": "Stopping the Flood Early",
    "ref": "Proverbs 17:14",
    "query": "Proverbs 17:14",
    "verse": "The beginning of strife is like breaching a dam, therefore stop contention before quarreling breaks out.",
    "thought": "Once a crack opens in a dam, the water quickly becomes unstoppable. Pausing to cool off when tension first rises is far easier than cleaning up afterward.",
    "q": "When I argue with someone close to me, what tiny spark most often sets things off?",
    "act": "Practice or agree on a pause phrase: \"Let's take a breather and get some water, then talk gently in a bit.\""
  },
  {
    "unit": 5,
    "title": "Confess and Pray Together",
    "ref": "James 5:16",
    "query": "James 5:16",
    "verse": "Confess your offenses to one another, and pray for one another, that you may be healed.",
    "thought": "Saying first, \"I didn't handle my part well either,\" is often the surest key to melting a stalemate. Honesty opens the door to real healing.",
    "q": "Which stalled relationship might actually be waiting for me to take the first step to apologize?",
    "act": "If you know you owe someone an apology today, send a short, sincere message owning your part."
  },
  {
    "unit": 5,
    "title": "Do Your Part for Peace",
    "ref": "Romans 12:18",
    "query": "Romans 12:18",
    "verse": "If it is possible, as much as it is up to you, be at peace with all men.",
    "thought": "Scripture stays remarkably realistic with \"if it is possible.\" We are responsible for bringing sincerity and goodwill, while accepting that we cannot control everyone else's response.",
    "q": "In a strained relationship right now, have I faithfully done my own part?",
    "act": "Release the need to make the other person like you immediately, and simply stay respectful."
  },
  {
    "unit": 5,
    "title": "Don't Delay Reconciliation",
    "ref": "Matthew 5:23–24",
    "query": "Matthew 5:23-24",
    "verse": "If therefore you are offering your gift at the altar, and there remember that your brother has anything against you, leave your gift there before the altar, and go your way. First be reconciled to your brother.",
    "thought": "Faith is never only a vertical line between us and God; it shows up in whether we are willing to lower our pride and mend what is broken with others.",
    "q": "What misunderstanding with someone has been sitting unresolved in the back of my mind?",
    "act": "Send a warm, peaceful greeting first—or lift that friend up in sincere prayer."
  },
  {
    "unit": 5,
    "title": "Love in Action and Truth",
    "ref": "1 John 3:18",
    "query": "1 John 3:18",
    "verse": "My little children, let's not love in word only, or with the tongue only, but in deed and truth.",
    "thought": "Gentle words bring comfort, yet what truly anchors a relationship over time is steady care, kept promises, and honest action.",
    "q": "With someone I love, what care that has stayed only in words could I turn into action?",
    "act": "Express care today through one tangible small gesture—pouring a glass of water, checking in, or helping with a minor chore."
  },
  {
    "unit": 5,
    "title": "Overcome Evil With Good",
    "ref": "Romans 12:21",
    "query": "Romans 12:21",
    "verse": "Don't be overcome by evil, but overcome evil with good.",
    "thought": "An eye for an eye only turns you into the very thing you dislike. Holding firm to your principles while refusing payback is the strongest kind of goodness.",
    "q": "When met with unfairness or coldness, how can I keep my boundaries without growing bitter?",
    "act": "Choose intentionally today not to let someone else's sour mood pull you into matching their tone."
  },
  {
    "unit": 5,
    "title": "Guard Against Gossip",
    "ref": "Proverbs 16:28",
    "query": "Proverbs 16:28",
    "verse": "A perverse man stirs up strife. A whisperer separates close friends.",
    "thought": "Talking about people behind their backs might bond a chat for a moment, yet it quietly erodes trust. Refusing gossip is where a safe community begins.",
    "q": "Did I nearly join in an unhelpful bit of gossip in a group chat or break room this week?",
    "act": "The next time a conversation turns critical of someone who isn't there, gently steer it somewhere kinder."
  },
  {
    "unit": 5,
    "title": "A True Friend",
    "ref": "Proverbs 17:17",
    "query": "Proverbs 17:17",
    "verse": "A friend loves at all times; and a brother is born for adversity.",
    "thought": "Crowds gather easily in good times; adversity reveals who is truly there. Investing deeply in two or three honest friends matters far more than chasing more likes.",
    "q": "If I faced a crisis tonight, who is the first person I could safely call?",
    "act": "Message an old friend today—don't stop at \"let's catch up sometime,\" suggest an actual date."
  },
  {
    "unit": 5,
    "title": "Carry One Another's Burdens",
    "ref": "Galatians 6:2",
    "query": "Galatians 6:2",
    "verse": "Bear one another's burdens, and so fulfill the law of Christ.",
    "thought": "Walking with someone isn't about fixing all their problems; it's sitting beside them and saying, \"You don't have to walk this stretch alone.\"",
    "q": "Who around me has seemed unusually quiet or stretched thin lately and might need real support?",
    "act": "Take one concrete small task off the plate of a tired friend, family member, or coworker today."
  },
  {
    "unit": 5,
    "title": "Words That Build Up",
    "ref": "Ephesians 4:29",
    "query": "Ephesians 4:29",
    "verse": "Let no corrupt speech proceed out of your mouth, but only what is good for building others up as the need may be, that it may give grace to those who hear.",
    "thought": "Words are seeds: they can sprout thorns or bloom into flowers. Asking \"Will this help the listener?\" before speaking prevents countless regrets.",
    "q": "With the people closest to me, do I offer more encouragement or more nitpicking?",
    "act": "Give a family member or coworker one specific expression of gratitude today—not just a passing \"thanks.\""
  },
  {
    "unit": 5,
    "title": "Gentle Toward Weakness",
    "ref": "Romans 15:1",
    "query": "Romans 15:1",
    "verse": "Now we who are strong ought to bear the weaknesses of the weak, and not to please ourselves.",
    "thought": "Having extra capacity right now is not a reason to look down on others; it's the chance to steady someone who can barely take another step.",
    "q": "In my relationships right now, where do I have a little extra margin to offer more grace?",
    "act": "Consciously soften one expectation today and give the other person room to move at their own pace."
  },
  {
    "unit": 5,
    "title": "Laying Down Judgment",
    "ref": "Matthew 7:1–2",
    "query": "Matthew 7:1-2",
    "verse": "Don't judge, so that you won't be judged. For with whatever judgment you judge, you will be judged.",
    "thought": "Every single person carries blind spots and unseen struggles. Less rushing to judge and more curiosity to understand make life far more spacious.",
    "q": "What kind of behavior am I quickest to criticize in other people?",
    "act": "Whenever you catch yourself judging someone today, quietly whisper, \"I am still learning too.\""
  },
  {
    "unit": 5,
    "title": "Spurring One Another On",
    "ref": "Hebrews 10:24",
    "query": "Hebrews 10:24",
    "verse": "Let's consider how to provoke one another to love and good works.",
    "thought": "Love is more than warm comfort; it also means sincerely drawing out good character and courage in one another.",
    "q": "Is there a sincere word of encouragement I've been holding in my heart without telling the person?",
    "act": "Write a short message affirming someone's character and send it today."
  },
  {
    "unit": 5,
    "title": "Unwearying Kindness",
    "ref": "1 Corinthians 13:7",
    "query": "1 Corinthians 13:7",
    "verse": "It bears all things, believes all things, hopes all things, and endures all things.",
    "thought": "Healthy relationships hold hope for tomorrow: even through friction today, both people believe there is room to learn and grow in truth and respect.",
    "q": "\"Believes all things\" doesn't mean blind naivety—how can I hold both trust and healthy boundaries in this relationship?",
    "act": "Share one honest expectation with someone important to you instead of waiting for them to guess."
  },
  {
    "unit": 5,
    "title": "Seventy Times Seven",
    "ref": "Matthew 18:21–22",
    "query": "Matthew 18:21-22",
    "verse": "Jesus said to him, \"I don't tell you until seven times, but until seventy times seven.\"",
    "thought": "Forgiveness is often a journey rather than a single event—each time the memory stings again, it is one more choice to hand the hurt back to God.",
    "q": "What hurt did I think I had moved past, yet it still aches softly when it comes to mind?",
    "act": "Stop scolding yourself for not being completely over it yet; give it again to time and prayer."
  },
  {
    "unit": 5,
    "title": "Becoming a Peacemaker",
    "ref": "Matthew 5:9",
    "query": "Matthew 5:9",
    "verse": "Blessed are the peacemakers, for they shall be called children of God.",
    "thought": "Peacemaking is not avoiding conflict or pretending everything is fine; it is stepping into tension with honesty and goodwill to build a bridge for dialogue.",
    "q": "In my group or family, could I be the person who lowers the heat rather than fanning the flames?",
    "act": "During a discussion today, try naming one shared value that both sides care about."
  },
  {
    "unit": 5,
    "title": "Honoring Those Closest",
    "ref": "Romans 12:10",
    "query": "Romans 12:10",
    "verse": "In love of the brothers be tenderly affectionate to one another; in honor preferring one another.",
    "thought": "It is easy to save our finest manners for strangers; what is truly precious is giving that same respect to the familiar people we live with every day.",
    "q": "Have I quietly dropped basic courtesy and respect with the people closest to me?",
    "act": "Respond to a family member or roommate you see every day with the warm tone you'd use for an honored guest."
  },
  {
    "unit": 5,
    "title": "Love Never Fails",
    "ref": "1 Corinthians 13:8",
    "query": "1 Corinthians 13:8",
    "verse": "Love never fails.",
    "thought": "Knowledge updates, achievements fade, and roles shift—only the love genuinely poured into others leaves a lasting warmth.",
    "q": "If I look back on today ten years from now, which relationships will I be gladdest I cherished?",
    "act": "Carve out a pocket of uninterrupted time today just to be present with that person."
  },
  {
    "unit": 5,
    "title": "Bless Instead of Repay",
    "ref": "1 Peter 3:9",
    "query": "1 Peter 3:9",
    "verse": "Not rendering evil for evil, or insult for insult; but instead blessing.",
    "thought": "Trading harsh words is easy. Choosing to bless even after an unpleasant moment shows your soul refuses to be taken hostage by someone else's negativity.",
    "q": "With someone hard to get along with, could I simply ask God to bless them and guide them well?",
    "act": "Silently offer a brief blessing for someone who has frustrated or hurt you."
  },
  {
    "unit": 5,
    "title": "Of One Heart and Mind",
    "ref": "Philippians 2:2",
    "query": "Philippians 2:2",
    "verse": "Make my joy full by being like-minded, having the same love, being of one accord, of one mind.",
    "thought": "Unity doesn't mean turning everyone into carbon copies; it means releasing personal stubbornness to walk together toward a better shared purpose.",
    "q": "On my team or in my family right now, am I clinging too tightly to \"my way is the only right way\"?",
    "act": "Intentionally adopt someone else's reasonable suggestion today and practice trusting your teammate."
  },
  {
    "unit": 5,
    "title": "Words That Heal",
    "ref": "Proverbs 12:18",
    "query": "Proverbs 12:18",
    "verse": "There is one who speaks rashly like the piercing of a sword, but the tongue of the wise heals.",
    "thought": "A cut may scab over quickly, yet the sting of a sharp word can linger for years. Learning to speak words that heal is a lifelong craft.",
    "q": "When I'm tired or hungry, am I especially prone to speaking sharply without thinking?",
    "act": "Next time you're drained, say honestly, \"I'm tired right now—can we talk after I rest?\""
  },
  {
    "unit": 5,
    "title": "Pray for Your Enemies",
    "ref": "Matthew 5:44",
    "query": "Matthew 5:44",
    "verse": "But I tell you, love your enemies, and pray for those who persecute you.",
    "thought": "This may be one of the hardest invitations in the Gospel. Praying for someone who hurt you never excuses the harm; it refuses to let hatred move into your heart long-term.",
    "q": "What part of this invitation feels hardest or brings up resistance in me? It's okay to be honest.",
    "act": "Don't force fake warmth—simply ask God to bring justice, mercy, and peace."
  },
  {
    "unit": 5,
    "title": "Sincere Love",
    "ref": "Romans 12:9",
    "query": "Romans 12:9",
    "verse": "Let love be without hypocrisy. Abhor that which is evil. Cling to that which is good.",
    "thought": "Real love isn't endless people-pleasing or surface politeness. Loving sincerely while clearly refusing what is wrong is what makes love healthy and lasting.",
    "q": "Is there a relationship where I've pretended everything is fine simply because I didn't want to upset someone?",
    "act": "Open a gentle conversation with, \"I really care about this relationship, so I'd like to talk honestly about...\""
  },
  {
    "unit": 5,
    "title": "No Favoritism in Love",
    "ref": "James 2:1",
    "query": "James 2:1",
    "verse": "My brothers, don't hold the faith of our glorious Lord Jesus Christ with partiality.",
    "thought": "It's natural to gravitate toward people who seem polished or just like us. Deliberately noticing the quiet or overlooked makes any community warmer.",
    "q": "In the gatherings I regularly attend, who gets accidentally overlooked most easily?",
    "act": "At your next gathering, make a point to sit beside that quieter person and ask how they've been."
  },
  {
    "unit": 5,
    "title": "No Need to Compete",
    "ref": "Galatians 5:26",
    "query": "Galatians 5:26",
    "verse": "Let's not become conceited, provoking one another, and envying one another.",
    "thought": "Social feeds and tight circles often hide an unspoken rivalry. Letting go of the race for the spotlight lets everyone around you finally exhale.",
    "q": "In a recent conversation, did I subtly try to one-up the other person without realizing it?",
    "act": "Practice letting someone finish sharing a win today without rushing in with your own story."
  },
  {
    "unit": 5,
    "title": "Bearing With One Another",
    "ref": "Colossians 3:13",
    "query": "Colossians 3:13",
    "verse": "Bearing with one another, and forgiving each other, if any man has a complaint against any.",
    "thought": "Whenever two real human beings live or work side by side, friction and misunderstandings are inevitable. Forbearance is patience chosen again and again.",
    "q": "When small friction pops up, do I tend to give the silent treatment or find a good moment to clear the air?",
    "act": "Over one minor awkwardness today, extend a brief, warm gesture of goodwill first."
  },
  {
    "unit": 5,
    "title": "Faithful Like a Lighthouse",
    "ref": "Proverbs 27:6",
    "query": "Proverbs 27:6",
    "verse": "The wounds of a friend are faithful, although the kisses of an enemy are profuse.",
    "thought": "Plenty of people say only what is easy to hear; a friend who loves you enough to tell you the honest truth when it matters is rare treasure.",
    "q": "Which friends in my life have I truly given permission to speak honestly into my blind spots?",
    "act": "Thank a friend whose honest word once helped you grow."
  },
  {
    "unit": 5,
    "title": "Weep With Those Who Weep",
    "ref": "Romans 12:15",
    "query": "Romans 12:15",
    "verse": "Rejoice with those who rejoice. Weep with those who weep.",
    "thought": "Walking beside someone in sorrow doesn't require quick clichés like \"everything will be fine\" or neat advice. Quiet, attentive presence is the deepest comfort.",
    "q": "Who near me is walking through loss right now and needs company far more than advice?",
    "act": "Send an advice-free text: \"Thinking of you today. No need to rush a reply—I'm here whenever you want to talk.\""
  },
  {
    "unit": 6,
    "title": "Working as for the Lord",
    "ref": "Colossians 3:23",
    "query": "Colossians 3:23",
    "verse": "And whatever you do, work heartily, as for the Lord, and not for men.",
    "thought": "Even when a task looks small and ordinary, doing it with honesty and care can turn everyday work into a gentle act of worship.",
    "q": "What dull task in my current work could look different if I viewed it with a fresh heart?",
    "act": "Pour a little extra focus and care into one routine task today."
  },
  {
    "unit": 6,
    "title": "Establish the Work of Our Hands",
    "ref": "Psalm 90:17",
    "query": "Psalm 90:17",
    "verse": "Let the favor of the Lord our God be on us. Establish the work of our hands for us. Yes, establish the work of our hands.",
    "thought": "Our part is to plant and water faithfully; whether it bears lasting fruit and meaning depends on the Lord's blessing to establish it.",
    "q": "In the project or work on my desk, what part do I most hope genuinely helps people?",
    "act": "Before starting work, take ten seconds to pray: \"May the work of my hands today bless someone else.\""
  },
  {
    "unit": 6,
    "title": "Honest Scales",
    "ref": "Proverbs 11:1",
    "query": "Proverbs 11:1",
    "verse": "A false balance is an abomination to the LORD, but accurate weights are his delight.",
    "thought": "Integrity shows up most in the small places nobody checks: expenses, time, promises, and numbers. Better to earn a little slower and sleep in peace.",
    "q": "In my workplace or school, is there any \"everyone does it\" shortcut worth watching carefully?",
    "act": "Double-check one small detail or commitment today to make sure it is completely honest and uninflated."
  },
  {
    "unit": 6,
    "title": "Diligent Hands",
    "ref": "Proverbs 10:4",
    "query": "Proverbs 10:4",
    "verse": "He becomes poor who works with a lazy hand, but the hand of the diligent brings wealth.",
    "thought": "Grace never excuses laziness. Steadily sharpening your craft and doing your part well is a deeply practical way to love both yourself and your community.",
    "q": "What foundational skill have I been skipping over lately that deserves fresh practice?",
    "act": "Set your phone aside for twenty focused minutes and push one postponed task meaningfully forward."
  },
  {
    "unit": 6,
    "title": "The Lord Directs Our Steps",
    "ref": "Proverbs 16:9",
    "query": "Proverbs 16:9",
    "verse": "A man's heart plans his course, but the LORD directs his steps.",
    "thought": "Plans matter deeply, yet plans are not God. Making room for revisions and detours often leads us straight into grace at an unexpected corner.",
    "q": "Looking back on my career or studies, which unexpected detour later turned out to be a blessing?",
    "act": "Review your goals for this season and leave a little flexible margin for course corrections."
  },
  {
    "unit": 6,
    "title": "Humility Over Rivalry",
    "ref": "Philippians 2:3",
    "query": "Philippians 2:3",
    "verse": "Doing nothing through rivalry or through conceit, but in humility, each counting others better than himself.",
    "thought": "Healthy teamwork never needs to push others down so you can stand taller. Celebrating your teammates' strengths carries everyone farther.",
    "q": "Whose quiet contribution on my team tends to go unnoticed?",
    "act": "In a meeting or group chat today, publicly thank or recognize a colleague's effort."
  },
  {
    "unit": 6,
    "title": "Rest Beyond Work",
    "ref": "Psalm 127:2",
    "query": "Psalm 127:2",
    "verse": "It is vain for you to rise up early, to stay up late, eating the bread of toil; for he gives sleep to his loved ones.",
    "thought": "Anxious overtime does not double your worth; it only burns up your joy. Closing your laptop on time is a way of trusting that the world doesn't rest on your shoulders alone.",
    "q": "How long has it been since I stopped work on time and rested without guilt?",
    "act": "Set a clear stopping time for work today and shut off your screen right on schedule."
  },
  {
    "unit": 6,
    "title": "Practice the Gifts You Have",
    "ref": "1 Timothy 4:14–15",
    "query": "1 Timothy 4:14-15",
    "verse": "Don't neglect the gift that is in you... Be diligent in these things. Give yourself wholly to them, that your progress may be revealed to all.",
    "thought": "Gifts are like seeds—they grow strong through steady learning and practice. Don't dismiss your potential just because early attempts feel clumsy.",
    "q": "Is there a strength others once affirmed in me that has been gathering dust?",
    "act": "Block out thirty minutes this week to pick up a skill or craft you'd like to sharpen again."
  },
  {
    "unit": 6,
    "title": "Leading With Humility",
    "ref": "Matthew 20:26–27",
    "query": "Matthew 20:26-27",
    "verse": "Whoever desires to become great among you shall be your servant. Whoever desires to be first among you shall be your bondservant.",
    "thought": "Influence that truly earns respect doesn't come from titles or volume—it comes from your willingness to shelter those behind you and clear the path ahead.",
    "q": "When I hold decision-making power or extra experience, am I looking out for those with less?",
    "act": "Take time to help a newer colleague or student untangle one confusing step nobody else wants to explain."
  },
  {
    "unit": 6,
    "title": "Keeping Your Word",
    "ref": "Psalm 15:4",
    "query": "Psalm 15:4",
    "verse": "He keeps his oath even when it hurts, and doesn't change.",
    "thought": "Keeping a promise even after it turns out to cost more than expected is the rarest—and strongest—reputation you can build.",
    "q": "Is there a small commitment I made that I have been putting off?",
    "act": "Send a clear status update or completion date for that promise today."
  },
  {
    "unit": 6,
    "title": "The Wisdom of Contentment",
    "ref": "1 Timothy 6:6",
    "query": "1 Timothy 6:6",
    "verse": "But godliness with contentment is great gain.",
    "thought": "Contentment doesn't mean giving up on growth; it means refusing to let endless comparison and greed swallow the real peace and joy you already have.",
    "q": "Have I been chasing the next milestone or number so hard that I forgot to enjoy what is already here?",
    "act": "Write down three things in your life right now that are already enough and worth celebrating."
  },
  {
    "unit": 6,
    "title": "Many Parts, One Body",
    "ref": "1 Corinthians 12:14",
    "query": "1 Corinthians 12:14",
    "verse": "For the body is not one member, but many.",
    "thought": "The eye cannot tell the ear, \"I don't need you.\" Every healthy team needs drivers, detail-checkers, and peacemakers alike.",
    "q": "Have I grown impatient lately with someone whose work style is completely different from mine?",
    "act": "Think of one teammate who works very differently from you and name a blind spot they help the team cover."
  },
  {
    "unit": 6,
    "title": "Don't Grow Weary",
    "ref": "Galatians 6:9",
    "query": "Galatians 6:9",
    "verse": "Let's not be weary in doing good, for we will reap in due season if we don't give up.",
    "thought": "The most meaningful work feels hardest in the quiet middle stretch before results show up. When your direction is right, steady sowing is never wasted.",
    "q": "What long-term effort feels stuck in that tired middle stretch for me right now?",
    "act": "Look back at where you were three months ago and acknowledge how far you have quietly come."
  },
  {
    "unit": 6,
    "title": "Shining Through Good Work",
    "ref": "Matthew 5:16",
    "query": "Matthew 5:16",
    "verse": "Even so, let your light shine before men, that they may see your good works and glorify your Father who is in heaven.",
    "thought": "Excellence and sincerity speak louder than slogans. Simply being someone others find dependable and kind is a quiet, precious witness.",
    "q": "If someone asked my coworkers to describe my work ethic, what would I hope they say?",
    "act": "Keep every piece of work and every message you send today clear and courteous."
  },
  {
    "unit": 6,
    "title": "No Shortcuts Worth Taking",
    "ref": "Proverbs 13:11",
    "query": "Proverbs 13:11",
    "verse": "Wealth gained dishonestly dwindles away, but he who gathers by hand makes it grow.",
    "thought": "Shortcuts that look too good to be true usually hide a steeper price. Steadily earned skill and reputation cannot easily be taken from you.",
    "q": "Have I nearly been swayed by an unrealistic offer lately because I wanted quick results?",
    "act": "Remind yourself to return to the fundamentals and do the honest work right in front of you."
  },
  {
    "unit": 6,
    "title": "Resting for the Long Road",
    "ref": "Mark 6:31",
    "query": "Mark 6:31",
    "verse": "He said to them, \"Come away by yourselves to a quiet place, and rest a while.\"",
    "thought": "Even when the disciples were busy with miracles and ministry, Jesus invited them to step back and rest. Burning out is not faithfulness; it's a warning light.",
    "q": "Do I quietly treat running on empty as proof that I'm working hard and deeply committed?",
    "act": "Leave one half-day completely blank this weekend with no obligations packed into it."
  },
  {
    "unit": 6,
    "title": "Seek the Peace of Your City",
    "ref": "Jeremiah 29:7",
    "query": "Jeremiah 29:7",
    "verse": "Seek the peace of the city where I have caused you to be carried away captive, and pray to the LORD for it; for in its peace you will have peace.",
    "thought": "Even if you aren't in your dream city or ideal company yet, you can still bring goodness and peace right where you are—never treating today as a throwaway waiting room.",
    "q": "In the place I'm temporarily living or working right now, what small blessing can I still bring?",
    "act": "Spend one quiet minute praying for the peace and well-being of your school, workplace, or neighborhood."
  },
  {
    "unit": 6,
    "title": "Faithful With What Is Given",
    "ref": "Matthew 25:21",
    "query": "Matthew 25:21",
    "verse": "Well done, good and faithful servant. You have been faithful over a few things; I will set you over many things.",
    "thought": "The reward never hinged on whether someone started with five talents or two; it hinged on using what was already in their hands faithfully.",
    "q": "What \"two talents\"—what modest resource or opportunity—has been placed in my hands right now?",
    "act": "Take good care of one space, budget, or relationship you already have that has been neglected."
  },
  {
    "unit": 6,
    "title": "Free From Money's Grip",
    "ref": "Luke 12:15",
    "query": "Luke 12:15",
    "verse": "For a man's life doesn't consist of the abundance of the things which he possesses.",
    "thought": "Earning and saving wisely matter, yet your bank balance should never define your worth. Many of the warmest gifts in life cost nothing at all.",
    "q": "What free gift today—sunlight, health, laughter, or good company—deserves my gratitude?",
    "act": "Treat yourself today to a simple, joyful walk or a quiet cup of tea at home without spending much."
  },
  {
    "unit": 6,
    "title": "Stepping Through Transitions",
    "ref": "Isaiah 45:2",
    "query": "Isaiah 45:2",
    "verse": "I will go before you and make the rough places smooth. I will break the gates of bronze in pieces and cut apart the bars of iron.",
    "thought": "Graduation, career changes, new ventures, or retirement can all feel like locked doors. Prepare and knock faithfully, trusting that the right doors will open.",
    "q": "In the transition I'm facing, which unknown needs my most courageous preparation right now?",
    "act": "Update one document, resume, or plan today to get ready for the next chapter."
  },
  {
    "unit": 6,
    "title": "Enough to Share",
    "ref": "Ephesians 4:28",
    "query": "Ephesians 4:28",
    "verse": "Work earnestly, doing something good with your own hands, so that you may have something to share with those in need.",
    "thought": "Hard work provides for yourself and your family, and it opens a higher joy too: having enough left over to help someone in need.",
    "q": "Within my means, could I regularly set aside a little margin to bless someone else?",
    "act": "Plan one small act of generosity today—treating someone, sharing what you have, or supporting a worthy cause."
  },
  {
    "unit": 6,
    "title": "Fairness to Every Worker",
    "ref": "Leviticus 19:13",
    "query": "Leviticus 19:13",
    "verse": "You shall not oppress your neighbor, nor rob him. The wages of a hired servant shall not remain with you all night until the morning.",
    "thought": "Scripture cares deeply about the dignity of workers. Paying on time, honoring promises, and treating frontline staff with respect are everyday acts of justice.",
    "q": "Do I consistently show gratitude and respect to servers, delivery drivers, and entry-level staff?",
    "act": "Look someone who serves you today in the eye and offer a sincere thank you."
  },
  {
    "unit": 6,
    "title": "Never Despise Small Beginnings",
    "ref": "Zechariah 4:10",
    "query": "Zechariah 4:10",
    "verse": "For who despises the day of small things?",
    "thought": "Every remarkable piece of work and every lasting mission began as a rough draft and one tiny decision. Do not look down on where you start today.",
    "q": "What small beginning have I kept dismissing just because it seemed \"too insignificant\"?",
    "act": "Spend fifteen minutes today turning that small idea in your head into a real first step."
  },
  {
    "unit": 6,
    "title": "Let Your Yes Be Yes",
    "ref": "Matthew 5:37",
    "query": "Matthew 5:37",
    "verse": "But let your 'Yes' be 'Yes' and your 'No' be 'No.'",
    "thought": "You don't need inflated promises or vague deflections. Straightforward, honest answers save both you and others countless misunderstandings.",
    "q": "Is there a fuzzy \"maybe\" I gave lately that really deserves a clear answer?",
    "act": "Give a polite, clear answer today to one open invitation or pending request."
  },
  {
    "unit": 6,
    "title": "A Heart Eager to Learn",
    "ref": "Proverbs 18:15",
    "query": "Proverbs 18:15",
    "verse": "The heart of the discerning gets knowledge. The ear of the wise seeks knowledge.",
    "thought": "Whatever your age or title, keeping a learner's willingness to ask questions and listen to fresh perspectives keeps your life flowing like fresh water.",
    "q": "What new field or younger colleague's perspective has sparked my curiosity lately?",
    "act": "Ask someone in a different field one honest question today about something you'd like to understand."
  },
  {
    "unit": 6,
    "title": "Your Labor Is Not in Vain",
    "ref": "1 Corinthians 15:58",
    "query": "1 Corinthians 15:58",
    "verse": "Therefore, my beloved brothers, be steadfast, immovable, always abounding in the Lord's work, because you know that your labor is not in vain in the Lord.",
    "thought": "Doing the right thing doesn't always bring instant applause or payoff, yet no effort offered in love and integrity is ever wasted in the Lord.",
    "q": "What demanding, unnoticed effort am I sticking with that deserves to have its value affirmed today?",
    "act": "Remind yourself once today: \"No good effort offered with care is ever wasted.\""
  },
  {
    "unit": 6,
    "title": "Faith in Everyday Life",
    "ref": "Colossians 3:17",
    "query": "Colossians 3:17",
    "verse": "Whatever you do, in word or in deed, do all in the name of the Lord Jesus, giving thanks to God the Father through him.",
    "thought": "Faith isn't an app you only open on Sunday mornings. It shows up in the tone of your Monday email and how you respond when something goes wrong.",
    "q": "If my everyday habits this week were a picture of my faith, what would they show?",
    "act": "Pick one meeting or work block tomorrow morning to practice deliberate patience and gratitude."
  },
  {
    "unit": 6,
    "title": "Plans for Peace and Hope",
    "ref": "Jeremiah 29:11",
    "query": "Jeremiah 29:11",
    "verse": "\"For I know the thoughts that I think toward you,\" says the LORD, \"thoughts of peace, and not of evil, to give you hope and a future.\"",
    "thought": "Even while waiting for a new role or discerning your next direction, you can still live today fully with steady hope.",
    "q": "When I look at my work or studies over the next few years, what worry can I trade for quiet hope?",
    "act": "Write down one direction you are working toward and the good you hope it will bring to others."
  },
  {
    "unit": 6,
    "title": "Rising Again",
    "ref": "Proverbs 24:16",
    "query": "Proverbs 24:16",
    "verse": "For a righteous man falls seven times and rises up again.",
    "thought": "Failure is an event, not an identity. What sets people apart isn't never stumbling, but brushing off the dust and choosing to get back up.",
    "q": "What useful adjustment did my most recent misstep teach me?",
    "act": "Reframe one recent setback into two practical principles for doing better next time."
  },
  {
    "unit": 6,
    "title": "My Times Are in Your Hands",
    "ref": "Psalm 31:15",
    "query": "Psalm 31:15",
    "verse": "My times are in your hand.",
    "thought": "We cannot control the economy or shifting tides around us, yet we can place our whole timeline into the steady hands of a loving God.",
    "q": "When I think about the uncertainties of the coming years, what kind of steadiness does this verse give me?",
    "act": "Spend two quiet minutes in prayer, placing both this year's efforts and its regrets back into God's hands."
  },
  {
    "unit": 7,
    "title": "A Home Built on Wisdom",
    "ref": "Proverbs 24:3–4",
    "query": "Proverbs 24:3-4",
    "verse": "Through wisdom a house is built; by understanding it is established; by knowledge the rooms are filled with all rare and beautiful treasure.",
    "thought": "A warm home is never piled together out of luxury decor; it is built brick by brick through daily wisdom, respect, and gentleness.",
    "q": "Where in my home do I most need to bring a little more patience and wisdom right now?",
    "act": "When you get home today, greet your family first instead of scrolling on your phone or complaining."
  },
  {
    "unit": 7,
    "title": "The Blessing of Honoring Parents",
    "ref": "Ephesians 6:2–3",
    "query": "Ephesians 6:2-3",
    "verse": "Honor your father and mother, which is the first commandment with a promise: that it may be well with you, and you may live long on the earth.",
    "thought": "In adulthood, honoring parents does not necessarily mean agreeing with everything without question; it means respecting their care and their limits with maturity and gratitude.",
    "q": "How long has it been since I genuinely checked in on how my parents (or the elders who raised me) are doing?",
    "act": "Call or message your parents or an elder today and thank them for one small thing."
  },
  {
    "unit": 7,
    "title": "Walking Gently with Family",
    "ref": "Colossians 3:21",
    "query": "Colossians 3:21",
    "verse": "Fathers, don't provoke your children, so that they won't be discouraged.",
    "thought": "The most lasting gift we can give the younger generation is not ideal circumstances, but knowing that even when they make mistakes, home is still a safe place.",
    "q": "In my interactions with younger family members or junior colleagues, what is my rough ratio of encouragement to criticism?",
    "act": "Today, affirm a younger person around you for the effort they are putting in."
  },
  {
    "unit": 7,
    "title": "Respecting One Another as Ourselves",
    "ref": "Ephesians 5:33",
    "query": "Ephesians 5:33",
    "verse": "Nevertheless each of you must also love his own wife even as himself; and let the wife see that she respects her husband.",
    "thought": "In close relationships, familiarity can make us forget to cherish each other. Ongoing respect and attentive listening keep love warm through the ordinary routines of daily life.",
    "q": "What small gesture would help my partner or family members feel most cared for right now?",
    "act": "Take the initiative to handle one household chore that your partner or housemate usually does."
  },
  {
    "unit": 7,
    "title": "Guiding Children in the Right Way",
    "ref": "Proverbs 22:6",
    "query": "Proverbs 22:6",
    "verse": "Train up a child in the way he should go, and when he is old he will not depart from it.",
    "thought": "Children rarely learn from the grand principles we talk about; they learn from the way we live, treat others, and carry ourselves under pressure.",
    "q": "What kind of faith do I hope the next generation sees reflected in the way I live?",
    "act": "At dinner or before bed tonight, share one thing you are thankful for from today with your family."
  },
  {
    "unit": 7,
    "title": "The Duty of Caring for Family",
    "ref": "1 Timothy 5:8",
    "query": "1 Timothy 5:8",
    "verse": "But if anyone doesn't provide for his own, and especially his own household, he has denied the faith and is worse than an unbeliever.",
    "thought": "Faith that truly touches the ground begins with caring for our own household. Do what is within your means to look out for your family in practical, faithful ways.",
    "q": "Is there a practical need of a family member that I have been putting off helping with?",
    "act": "Take one step forward today on a small home repair, appointment, or household bill."
  },
  {
    "unit": 7,
    "title": "Willing and Joyful Hospitality",
    "ref": "Hebrews 13:2",
    "query": "Hebrews 13:2",
    "verse": "Don't forget to show hospitality to strangers, for in doing so, some have entertained angels without knowing it.",
    "thought": "Hospitality is not about putting on an elaborate banquet; it is about opening your heart and table so someone who is lonely or busy feels welcomed and accepted.",
    "q": "Is there room in my home—or my weekend—to invite a friend over for a cup of tea?",
    "act": "Reach out and invite a friend or relative you haven't seen in a while to share a simple meal."
  },
  {
    "unit": 7,
    "title": "Love Better Than Abundance",
    "ref": "Proverbs 15:17",
    "query": "Proverbs 15:17",
    "verse": "Better is a dinner of herbs, where love is, than a fattened calf with hatred.",
    "thought": "An ordinary home-cooked meal shared with laughter and sincerity beats a cold, extravagant feast every time. The quality of our relationships nourishes the soul far more than outward comfort.",
    "q": "Have I been pouring too much energy into appearances at the cost of simply enjoying relaxed time together?",
    "act": "Let go of perfection tonight and enjoy one simple, unhurried meal with your family."
  },
  {
    "unit": 7,
    "title": "Treasuring Peace at Home",
    "ref": "Proverbs 17:1",
    "query": "Proverbs 17:1",
    "verse": "Better is a dry morsel with quietness than a house full of feasting with strife.",
    "thought": "Material comfort can make life more convenient, but it can never buy peace at home. Letting go of a small argument or bit of stubbornness often restores calm to the whole house right away.",
    "q": "What small household matter most easily sparks an argument? Can I be the first to step back?",
    "act": "If a disagreement comes up today over chores or schedules, practice discussing it gently instead of complaining."
  },
  {
    "unit": 7,
    "title": "Faithful Kindness to Kin",
    "ref": "Ruth 1:16",
    "query": "Ruth 1:16",
    "verse": "For where you go, I will go; and where you stay, I will stay. Your people will be my people, and your God my God.",
    "thought": "Ruth chose to stay loyally beside her mother-in-law when there was nothing to gain, giving us one of the most moving portraits of love across generations. Sometimes presence is the deepest grace.",
    "q": "Which older member of my family might be feeling left behind or lonely lately?",
    "act": "Set aside quiet time to listen to an older relative share stories from the past, without rushing to interrupt or correct."
  },
  {
    "unit": 7,
    "title": "Gentle Reminders for One Another",
    "ref": "Colossians 3:19",
    "query": "Colossians 3:19",
    "verse": "Husbands, love your wives, and don't be bitter against them.",
    "thought": "Authority and familiarity are never an excuse for harsh words. True, mature protection makes the people closest to you feel safe and at ease around you.",
    "q": "When I'm under stress, do I accidentally save my worst tone for the people at home?",
    "act": "Take three slow, deep breaths before stepping through your front door, leaving outside irritation at the threshold."
  },
  {
    "unit": 7,
    "title": "A Cord of Three Strands",
    "ref": "Ecclesiastes 4:12",
    "query": "Ecclesiastes 4:12",
    "verse": "If a man prevails against one who is alone, two shall withstand him; and a cord of three strands is not quickly broken.",
    "thought": "When families and relationships rely only on pulling one another along, everyone grows weary. Placing God at the center adds the strongest, steadiest strand of all.",
    "q": "How long has it been since my family and I quietly prayed for one another's needs together?",
    "act": "Tonight before sleep, name each member of your family in your heart and lift up a short prayer of blessing for them."
  },
  {
    "unit": 7,
    "title": "Honoring Siblings and Differences",
    "ref": "Genesis 45:7–8",
    "query": "Genesis 45:7-8",
    "verse": "God sent me before you to preserve for you a remnant in the earth, and to save you alive by a great deliverance.",
    "thought": "After enduring deep wounds, Joseph still chose to see God's larger preservation. Even imperfect families can move gradually toward health and reconciliation.",
    "q": "In dealing with differences in my family of origin or among siblings, do I need healthier boundaries or a little more grace?",
    "act": "Write down either one thing you appreciate about a family member or one gentle boundary you decide to keep."
  },
  {
    "unit": 7,
    "title": "Keeping No Record of Old Wrongs",
    "ref": "Colossians 3:14",
    "query": "Colossians 3:14",
    "verse": "Above all these things, walk in love, which is the bond of perfection.",
    "thought": "Every family goes through seasons of friction and adjustment. Love is like a gentle ribbon that ties different personalities—and occasional bumps—back together securely.",
    "q": "If I could view a family member with a fresh start today, what old grievance would I choose to lay down?",
    "act": "Offer a genuine smile or an encouraging pat on the shoulder to someone in your family today."
  },
  {
    "unit": 7,
    "title": "Protecting a Child's Heart",
    "ref": "Ephesians 6:4",
    "query": "Ephesians 6:4",
    "verse": "You fathers, don't provoke your children to wrath, but nurture them in the discipline and instruction of the Lord.",
    "thought": "Guidance and love never contradict each other: clear, healthy boundaries give children safety, while gentle respect gives them the confidence to grow.",
    "q": "Have my corrections for younger ones accidentally carried my own anxiety or concern for saving face?",
    "act": "Before correcting a child or younger person next time, pause and ask yourself: 'Am I saying this for their good, or because I'm afraid of looking bad?'"
  },
  {
    "unit": 7,
    "title": "Grace and Trust",
    "ref": "Proverbs 31:26",
    "query": "Proverbs 31:26",
    "verse": "She opens her mouth with wisdom. Kind instruction is on her tongue.",
    "thought": "The most inviting voice in a home is not a top-down command, but words shaped by wisdom and kindness that put hearts at ease.",
    "q": "When the people in my home hear me start to speak, do they usually relax or tense up?",
    "act": "Practice softening your pace and tone with your family today, and leave out one hurried nudge."
  },
  {
    "unit": 7,
    "title": "Strength for Caregivers",
    "ref": "Isaiah 46:4",
    "query": "Isaiah 46:4",
    "verse": "Even to old age I am he, and even to gray hairs I will carry you. I have made, and I will bear. Yes, I will carry, and will deliver.",
    "thought": "When the weight of caring for aging parents or young children feels like more than you can carry, remember that your Creator is gently carrying you too.",
    "q": "As a caregiver, have I overlooked my own need to be cared for and to rest today?",
    "act": "Allow yourself to accept one small offer of help from someone else, or carve out fifteen minutes simply to breathe."
  },
  {
    "unit": 7,
    "title": "Remembering Blessings at Home",
    "ref": "Psalm 128:1–2",
    "query": "Psalm 128:1-2",
    "verse": "Blessed is everyone who fears Yahweh, who walks in his ways. For you will eat the labor of your hands. You will be happy, and it will be well with you.",
    "thought": "Ordinary, steady days—a warm meal, companions who look out for each other, peaceful sleep through the night—are themselves rich blessings.",
    "q": "What small joys at home have I grown so used to that I almost forgot to be thankful for them?",
    "act": "Take a photo of a small corner of your home that brings you peace, and write down one note of gratitude."
  },
  {
    "unit": 7,
    "title": "Building Bridges Across Generations",
    "ref": "Psalm 145:4",
    "query": "Psalm 145:4",
    "verse": "One generation will commend your works to another, and will declare your mighty acts.",
    "thought": "Every generation speaks its own language and keeps its own rhythm. Patiently telling the stories of grace we have lived—and patiently listening to the struggles of the young—is how love is handed down.",
    "q": "How can I share a value I treasure with another generation without sounding preachy?",
    "act": "Ask someone from a different age group a light question today: 'What small thing made you happiest lately?'"
  },
  {
    "unit": 7,
    "title": "Walking Together in One Heart",
    "ref": "Genesis 2:24",
    "query": "Genesis 2:24",
    "verse": "Therefore a man will leave his father and his mother, and will join with his wife, and they will be one flesh.",
    "thought": "Healthy, independent boundaries are a blessing for building a new home. Guard one another's hearts so outside pressures cannot pull apart your promise to walk together.",
    "q": "Between our close relationship and both families of origin, do we have healthy enough boundaries and shared understanding?",
    "act": "Sit quietly with your partner and talk about the most tiring thing from each of your weeks—just listen without judging."
  },
  {
    "unit": 7,
    "title": "Honoring the Dignity of Elders",
    "ref": "Proverbs 16:31",
    "query": "Proverbs 16:31",
    "verse": "Gray hair is a crown of splendor. It is attained by a life of righteousness.",
    "thought": "Society often chases youth and speed, yet Scripture honors elders who have weathered storms and kept their faith and gentleness intact.",
    "q": "Do I usually show patience and respect toward the elders in my family and community?",
    "act": "Spend five extra minutes chatting with an older person today without glancing down at your phone."
  },
  {
    "unit": 7,
    "title": "Never Carry Caregiving Alone",
    "ref": "Exodus 18:17–18",
    "query": "Exodus 18:17-18",
    "verse": "What you are doing is not good. You will surely wear away, both you, and this people that is with you; for the thing is too heavy for you. You are not able to perform it yourself alone.",
    "thought": "Moses' father-in-law reminded him that even a noble responsibility collapses if one person tries to carry it all. Learning to share the load and accept family or community support is wisdom.",
    "q": "Among my family responsibilities, which ones have I been stubbornly grinding through entirely on my own?",
    "act": "Have a calm conversation with your family about one small responsibility you can share."
  },
  {
    "unit": 7,
    "title": "Serving Together as a Household",
    "ref": "Joshua 24:15",
    "query": "Joshua 24:15",
    "verse": "But as for me and my house, we will serve Yahweh.",
    "thought": "Every home can slowly shape warm traditions of its own: giving thanks before meals, weekend walks, apologizing, and forgiving one another.",
    "q": "What small ritual would I like to build into my family home—or my solo living space?",
    "act": "Starting today, pause for ten quiet seconds before a meal to thank God for the food and His presence."
  },
  {
    "unit": 7,
    "title": "Welcoming Those Who Live Alone",
    "ref": "Psalm 68:6",
    "query": "Psalm 68:6",
    "verse": "God sets the lonely in families. He brings out the prisoners with singing.",
    "thought": "Home is not defined solely by blood ties or marriage. Through church, neighbors, and close friends, God prepares belonging for those living on their own as well.",
    "q": "What kind of connection and companionship do I—or a single friend near me—need a little more of?",
    "act": "Reach out to a friend who lives alone or is single and offer a warm, sincere check-in."
  },
  {
    "unit": 7,
    "title": "Facing Family Pain Honestly",
    "ref": "Ezekiel 18:20",
    "query": "Ezekiel 18:20",
    "verse": "The son shall not bear the iniquity of the father, neither shall the father bear the iniquity of the son.",
    "thought": "Wounds from the family we grew up in shape us, yet they do not lock us in forever. Starting with your generation, you can gently choose not to pass the hurt along.",
    "q": "What hurtful pattern from the past do I want to change starting with me?",
    "act": "In your journal, write down one good habit you want to keep and one harmful pattern you gently choose to lay down."
  },
  {
    "unit": 7,
    "title": "Dwelling Together in Harmony",
    "ref": "Psalm 133:1",
    "query": "Psalm 133:1",
    "verse": "See how good and how pleasant it is for brothers to live together in unity!",
    "thought": "A flawless family does not exist, yet when imperfect people choose to yield to one another and hold each other up, it becomes the loveliest sight on earth.",
    "q": "What small concession could I make this week to soften the atmosphere at home?",
    "act": "Step away from one pointless debate over who is right and who is wrong, giving both sides a graceful way out."
  },
  {
    "unit": 7,
    "title": "Watching Over the Next Generation",
    "ref": "Deuteronomy 6:6–7",
    "query": "Deuteronomy 6:6-7",
    "verse": "These words, which I command you today, shall be on your heart; and you shall teach them diligently to your children, and shall talk of them when you sit in your house, and when you walk by the way, and when you lie down, and when you rise up.",
    "thought": "The most natural way to pass on faith happens in the spaces between everyday conversations—on a walk, during a ride, or in one honest word about a hardship or a blessing.",
    "q": "What small, real moment from this week would be meaningful to share with my family?",
    "act": "Share one everyday lesson you've learned lately with a younger relative or close friend in a natural, conversational way."
  },
  {
    "unit": 7,
    "title": "Eyes of Mercy",
    "ref": "Luke 15:20",
    "query": "Luke 15:20",
    "verse": "While he was still far off, his father saw him, and was moved with compassion, and ran, and fell on his neck, and kissed him.",
    "thought": "Our Father is always watching down the road for His wandering child, ready to run and embrace without hesitation. Home should be the place on earth most willing to offer a second chance.",
    "q": "Is there someone in my life who is slowly finding their way back and most needs a warm embrace?",
    "act": "Look with gentler eyes today at a relative or friend you have been worried about for a long time."
  },
  {
    "unit": 7,
    "title": "Grace Around the Table",
    "ref": "Acts 2:46",
    "query": "Acts 2:46",
    "verse": "Day by day, continuing steadfastly with one accord in the temple, and breaking bread at home, they took their food with gladness and singleness of heart.",
    "thought": "Sharing a quiet, honest meal together is one of humanity's oldest and most healing ways to connect. Put the phone away and truly look at the people across the table.",
    "q": "How many meals this past week did I rush through while scrolling on my phone?",
    "act": "For one meal today, put your phone in a bag or another room and savor both the food and the company."
  },
  {
    "unit": 7,
    "title": "Peace to This House",
    "ref": "Luke 10:5",
    "query": "Luke 10:5",
    "verse": "Into whatever house you enter, first say, 'Peace be to this house.'",
    "thought": "Whenever we enter a room or a group chat, we can carry a spirit of peace with us. One gentle greeting can change the temperature of an entire house.",
    "q": "What kind of atmosphere do I hope to bring through the door at home—or at work—today?",
    "act": "When you arrive home, offer a smile first and give whoever lives with you a warm good evening or a word of thanks for their day."
  },
  {
    "unit": 7,
    "title": "Remembering Love with Kindness",
    "ref": "1 Corinthians 13:13",
    "query": "1 Corinthians 13:13",
    "verse": "But now faith, hope, and love remain—these three. The greatest of these is love.",
    "thought": "Through every season of life, what stands the test of time is not achievements or titles, but the faith, hope, and love we leave with one another.",
    "q": "What small act of love am I willing to place ahead of every item on my to-do list today?",
    "act": "Write a short thank-you note or message to a family member who has looked out for you."
  },
  {
    "unit": 8,
    "title": "Hope in the Midst of Suffering",
    "ref": "Romans 5:3–4",
    "query": "Romans 5:3-4",
    "verse": "Knowing that suffering produces perseverance; and perseverance, proven character; and proven character, hope.",
    "thought": "Scripture never dresses up pain to look pretty, yet it tells us honestly that the resilience and tenderness forged through hardship can never be bought in easy seasons.",
    "q": "What kind of quiet resilience is this hard season shaping in me right now?",
    "act": "Acknowledge yourself honestly: 'Even though it has been hard, I am still here today.'"
  },
  {
    "unit": 8,
    "title": "Never Alone in the Dark Valley",
    "ref": "Psalm 23:4",
    "query": "Psalm 23:4",
    "verse": "Even though I walk through the valley of the shadow of death, I will fear no evil, for you are with me. Your rod and your staff, they comfort me.",
    "thought": "The Shepherd does not always detour around the valley, yet He leads us personally through its darkest stretch. His presence is the greatest comfort for crossing the lows.",
    "q": "If I am walking through a valley right now, what is the truest thing I want to tell the Lord?",
    "act": "You don't have to force a smile. Spend one quiet minute placing your heavy heart honestly before Him."
  },
  {
    "unit": 8,
    "title": "He Wipes Away Every Tear",
    "ref": "Revelation 21:4",
    "query": "Revelation 21:4",
    "verse": "He will wipe away every tear from their eyes. Death will be no more; neither will there be mourning, nor crying, nor pain, any more.",
    "thought": "Today's injustice and heartache do not have the final word. That ultimate hope gives us a reason to keep walking even when the answers are not yet in sight.",
    "q": "What hard-to-understand loss makes me long for the day when tears are no more?",
    "act": "If you feel like crying, give yourself permission to let it out. Weakness is allowed here too."
  },
  {
    "unit": 8,
    "title": "Joy After Weeping",
    "ref": "Psalm 30:5",
    "query": "Psalm 30:5",
    "verse": "Weeping may stay for the night, but joy comes in the morning.",
    "thought": "The night can feel endless, yet dawn always arrives on time. Don't declare at three in the morning that the sun will never rise again.",
    "q": "Looking back at the hardest season of my life, what helped me hold on until morning?",
    "act": "Name one small source of support that carried you through a low season, and thank that person—or thank God—for it."
  },
  {
    "unit": 8,
    "title": "Pressed but Not Crushed",
    "ref": "2 Corinthians 4:8–9",
    "query": "2 Corinthians 4:8-9",
    "verse": "We are pressed on every side, yet not crushed; perplexed, yet not to despair; pursued, yet not forsaken; struck down, yet not destroyed.",
    "thought": "Paul admits being perplexed and struck down, yet not losing all hope. Naming hardship and holding onto hope can live side by side in the same heart.",
    "q": "In a situation that feels completely stuck right now, is there still a tiny crack where change could slip through?",
    "act": "Write down one small good thing that is still within your hands today."
  },
  {
    "unit": 8,
    "title": "Held by His Gracious Hand",
    "ref": "Psalm 37:23–24",
    "query": "Psalm 37:23-24",
    "verse": "Though he stumble, he shall not fall, for Yahweh holds him up with his hand.",
    "thought": "Sometimes safety doesn't mean never slipping; it means the moment you stumble, a strong and gentle hand catches you and keeps you from falling all the way down.",
    "q": "Have I ever felt like I couldn't hold on, only to receive timely help I didn't expect?",
    "act": "Keep one trusted line of contact open—for yourself or for a friend who is feeling low—whenever help is needed."
  },
  {
    "unit": 8,
    "title": "Sowing in Tears, Reaping in Joy",
    "ref": "Psalm 126:5",
    "query": "Psalm 126:5",
    "verse": "Those who sow in tears will reap in joy.",
    "thought": "Every day you chose to stay honest, keep loving, and keep showing up through tears counts—not a single seed pressed into the soil has been wasted.",
    "q": "Where am I still sowing in tears without seeing the harvest yet?",
    "act": "Give yourself a gentle pat and say: 'Today, I planted another good seed.'"
  },
  {
    "unit": 8,
    "title": "Light and Momentary Troubles",
    "ref": "2 Corinthians 4:17–18",
    "query": "2 Corinthians 4:17-18",
    "verse": "While we don't look at the things which are seen, but at the things which are not seen. For the things which are seen are temporal, but the things which are not seen are eternal.",
    "thought": "When you lengthen your gaze, the storm that seems to blot out the sky today will gradually recede in the wider horizon of eternity.",
    "q": "Five years from now, will this worry that consumed my whole day still look as overwhelming?",
    "act": "Pull your eyes away from short-term anxiety on your screen and look out a window into the distance for two minutes."
  },
  {
    "unit": 8,
    "title": "Peace That Overcomes the World",
    "ref": "John 16:33",
    "query": "John 16:33",
    "verse": "In the world you have trouble; but cheer up! I have overcome the world.",
    "thought": "Jesus never hides the fact that the world holds trouble, nor does He let trouble frighten us into defeat. Anchored in His victory, we can live more gently.",
    "q": "What storm once felt like the end of the world, yet I gradually made it through?",
    "act": "Re-read an older entry in your devotional journal and notice how far you have already come."
  },
  {
    "unit": 8,
    "title": "A Bruised Reed He Will Not Break",
    "ref": "Isaiah 42:3",
    "query": "Isaiah 42:3",
    "verse": "He won't break a bruised reed. He won't quench a dimly burning wick.",
    "thought": "When you feel reduced to a tiny flicker and close to snapping, the Lord never despises or rushes you; He carefully shields that fragile flame.",
    "q": "If I treated myself as that dimly burning wick right now, how would I protect it today?",
    "act": "Say no to one invitation or demand tonight that would drain your very last bit of energy, and focus on recovering."
  },
  {
    "unit": 8,
    "title": "He Knows Our Weakness",
    "ref": "Hebrews 4:15",
    "query": "Hebrews 4:15",
    "verse": "For we don't have a high priest who can't be touched with the feeling of our infirmities.",
    "thought": "Jesus lived through exhaustion, hunger, betrayal, and grief. He is not a distant spectator, but a companion who truly understands human sorrow.",
    "q": "What quiet ache feels like no one else understands it? Tell Him about it.",
    "act": "Write honestly in your notes: 'Lord, You know how hard this is,' and let it all out."
  },
  {
    "unit": 8,
    "title": "Praying Until Strength Returns",
    "ref": "Psalm 138:3",
    "query": "Psalm 138:3",
    "verse": "In the day that I called, you answered me. You encouraged me with strength in my soul.",
    "thought": "Sometimes our circumstances don't shift right away, yet after we pray, the strength inside to bear them is suddenly enough. That too is a profound answer.",
    "q": "When did a situation stay the same, yet my heart surprisingly steadied?",
    "act": "The next time emotions surge, give yourself two minutes to breathe and ask for inner strength."
  },
  {
    "unit": 8,
    "title": "Mercy in the Midst of Hardship",
    "ref": "2 Corinthians 1:3–4",
    "query": "2 Corinthians 1:3-4",
    "verse": "He comforts us in all our affliction, that we may be able to comfort those who are in any affliction, through the comfort with which we ourselves are comforted by God.",
    "thought": "Those who have walked through the dark know best how to light a gentle lamp for the next traveler. One day, your wound may become empathy for someone else.",
    "q": "Which valley I have walked through now helps me understand someone else's struggle more deeply?",
    "act": "Check in with a friend who is walking through a season similar to one you have already faced."
  },
  {
    "unit": 8,
    "title": "As the Deer Longs for Streams",
    "ref": "Psalm 42:1–2",
    "query": "Psalm 42:1-2",
    "verse": "As the deer pants for the water brooks, so my soul pants after you, God. My soul thirsts for God, for the living God.",
    "thought": "Dry seasons reveal what our souls truly crave. Admitting our thirst is the very beginning of finding our way back to the water.",
    "q": "What has left me feeling dry and unmotivated inside lately?",
    "act": "Pause with a good cup of tea and slowly read through your favorite Psalm."
  },
  {
    "unit": 8,
    "title": "An Unchanging Foundation",
    "ref": "Hebrews 13:8",
    "query": "Hebrews 13:8",
    "verse": "Jesus Christ is the same yesterday, today, and forever.",
    "thought": "The world reinvents itself every day, with rules and trends shifting overnight. How comforting to know that at the deepest center of life stands a rock that never moves.",
    "q": "What change has felt too fast and unsettling lately, and what has remained unchanged?",
    "act": "Write down three steady, trustworthy good things in your life that remain solid today."
  },
  {
    "unit": 8,
    "title": "Unafraid of Bad News",
    "ref": "Psalm 112:7",
    "query": "Psalm 112:7",
    "verse": "He will not be afraid of evil news. His heart is steadfast, trusting in Yahweh.",
    "thought": "Hard news never knocks politely before arriving, yet a heart rooted in truth won't be thrown into panic in the very first second.",
    "q": "If unwelcome news arrives today, what do I want to do first before reacting?",
    "act": "When something jolts you, give yourself three minutes to settle before deciding whom to call or how to respond."
  },
  {
    "unit": 8,
    "title": "Joy Even in Trials",
    "ref": "James 1:2–3",
    "query": "James 1:2-3",
    "verse": "Count it all joy, my brothers, when you fall into various trials, knowing that the testing of your faith produces endurance.",
    "thought": "This isn't a command to fake laughter when you're hurting; it reminds us that adversity isn't meaningless torment—it can forge deeper strength within us.",
    "q": "Beyond being frustrating, what might a recent setback be trying to teach me?",
    "act": "Trade one complaint for a question: 'What is one small thing I can learn from this?'"
  },
  {
    "unit": 8,
    "title": "Starlight in the Dark",
    "ref": "Isaiah 9:2",
    "query": "Isaiah 9:2",
    "verse": "The people who walked in darkness have seen a great light. The light has shined on those who lived in the land of the shadow of death.",
    "thought": "Light is light precisely because it dares to shine into darkness. You don't have to wait until every problem vanishes—light is already glowing beside you.",
    "q": "Even if things haven't fully turned around yet, where is a small but real glimmer of light right now?",
    "act": "Look up at the evening sky or the night stars once today to remind yourself that light is always there."
  },
  {
    "unit": 8,
    "title": "God Will Vindicate You",
    "ref": "Psalm 37:6",
    "query": "Psalm 37:6",
    "verse": "He will make your righteousness go out as the light, and your justice as the noonday.",
    "thought": "When we feel misunderstood or wronged, we long to defend ourselves with a hundred arguments at once. Sometimes, after offering one honest explanation, it is wiser to let time bring the truth to light.",
    "q": "Is there a misunderstanding I have already explained clearly, so I no longer need to keep exhausting myself over it?",
    "act": "Take a deep breath and release the mental replay of that argument, saving your energy for the life right in front of you."
  },
  {
    "unit": 8,
    "title": "The Reward of Endurance",
    "ref": "Hebrews 10:36",
    "query": "Hebrews 10:36",
    "verse": "For you need endurance so that, having done the will of God, you may receive the promise.",
    "thought": "Resilience is not gritting your teeth once and then burning out; it is keeping a steady breath on a long uphill climb and continuing forward.",
    "q": "Which long-term goal have I felt most impatient with lately?",
    "act": "Celebrate one small milestone you recently reached along that long road."
  },
  {
    "unit": 8,
    "title": "Though the Fig Tree Does Not Blossom",
    "ref": "Habakkuk 3:17–18",
    "query": "Habakkuk 3:17-18",
    "verse": "For though the fig tree doesn't flourish, nor fruit be in the vines... yet I will rejoice in Yahweh. I will be joyful in the God of my salvation!",
    "thought": "Mature faith isn't saying 'I'm happy whenever life goes my way'; it is holding onto a hope that cannot be stolen even when the harvest falls short.",
    "q": "When outcomes fall far below my expectations, what am I still willing to be thankful for?",
    "act": "Even if today didn't go smoothly, write down one small thing worth thanking God for before you sleep."
  },
  {
    "unit": 8,
    "title": "Finding True Healing",
    "ref": "Psalm 147:3",
    "query": "Psalm 147:3",
    "verse": "He heals the broken in heart, and binds up their wounds.",
    "thought": "Wounds need time to close and gentle hands to bandage them. If you are on the road to recovery, don't rush yourself into running a marathon today.",
    "q": "Have I given myself enough space to heal from past losses?",
    "act": "If low moods have felt heavy and hard to bear for a long time, be brave enough to reach out to a counselor or a local helpline (such as 1925 in Taiwan)."
  },
  {
    "unit": 8,
    "title": "Hope That Does Not Disappoint",
    "ref": "Romans 5:5",
    "query": "Romans 5:5",
    "verse": "And hope doesn't disappoint us, because God's love has been poured into our hearts through the Holy Spirit who was given to us.",
    "thought": "Our hope is not an empty promise; behind it stands a real, ongoing love holding us up. Dare to believe in good possibilities ahead.",
    "q": "How long has it been since I prayed thoughtfully for my hopes for the coming year?",
    "act": "Write down three quiet hopes you would love to see grow in your life over the next year."
  },
  {
    "unit": 8,
    "title": "Strong When We Are Weak",
    "ref": "2 Corinthians 12:10",
    "query": "2 Corinthians 12:10",
    "verse": "For when I am weak, then am I strong.",
    "thought": "Only when we stop pretending to be unstoppable do we finally ask for help and lean upward—and meet a gentle strength far greater than our own.",
    "q": "Am I forcing myself to carry something alone that calls for a friend's help or professional support?",
    "act": "Honestly tell one trusted person about the thing that has drained you most lately."
  },
  {
    "unit": 8,
    "title": "God Watches Over the Lonely",
    "ref": "Psalm 10:14",
    "query": "Psalm 10:14",
    "verse": "But you do see trouble and grief. You consider it to take it into your hand. The helpless commits himself to you.",
    "thought": "Every quiet injustice endured in an unseen corner has not escaped heaven's gaze. Justice may feel slow to arrive, yet goodness is never overlooked.",
    "q": "When I see so much unfairness in the world, how can I keep my heart tender instead of going numb?",
    "act": "Within your means, learn about one social issue or support a group serving vulnerable people."
  },
  {
    "unit": 8,
    "title": "Renewed Strength in Waiting",
    "ref": "Psalm 40:1–2",
    "query": "Psalm 40:1-2",
    "verse": "I waited patiently for Yahweh. He turned to me, and heard my cry. He brought me up also out of a horrible pit, out of the miry clay. He set my feet on a rock, and gave me a firm place to stand.",
    "thought": "The pit feels sticky and hard to climb out of right away, yet you have not been forgotten there. Steady rock is still waiting ahead.",
    "q": "If I feel stuck in the mud right now, who can be a steady hand I reach out to?",
    "act": "Focus today on just one small thing that steadies your footing: tidying up, getting enough sleep, or eating a warm meal."
  },
  {
    "unit": 8,
    "title": "Unafraid of Tomorrow",
    "ref": "Psalm 16:8",
    "query": "Psalm 16:8",
    "verse": "I have set Yahweh always before me. Because he is at my right hand, I shall not be moved.",
    "thought": "The secret to standing firm isn't having unshakable surroundings; it is who your heart is looking at. When your gaze rests on the steady Lord, even strong winds cannot sweep you off your feet.",
    "q": "What tends to throw me off balance fastest these days?",
    "act": "When anxiety rises, turn off your phone screen for thirty seconds and rest your eyes quietly on one steady point."
  },
  {
    "unit": 8,
    "title": "Those Who Mourn Will Be Comforted",
    "ref": "Matthew 5:4",
    "query": "Matthew 5:4",
    "verse": "Blessed are those who mourn, for they shall be comforted.",
    "thought": "There is no shame in tears; losing someone or something precious naturally hurts. Acknowledging grief is the very doorway to real comfort.",
    "q": "Is there a loss from this season that I never had the chance to properly grieve or say goodbye to?",
    "act": "Give yourself quiet space to honor that memory or feeling without rushing to tell yourself to 'be strong.'"
  },
  {
    "unit": 8,
    "title": "Faithfully Upholding All Things",
    "ref": "Hebrews 1:3",
    "query": "Hebrews 1:3",
    "verse": "Upholding all things by the word of his power.",
    "thought": "Even the galaxies and stars are held steadily in place. How much more can He hold little you and the worry weighing on you today?",
    "q": "When I picture the vastness and order of the universe, how does that shift the weight of my anxiety?",
    "act": "Look up at the sky or notice the veins of a single leaf today, marveling at the care that sustains all creation."
  },
  {
    "unit": 8,
    "title": "A Love That Never Lets Go",
    "ref": "Romans 8:38–39",
    "query": "Romans 8:38-39",
    "verse": "Neither death, nor life... nor things present, nor things to come... will be able to separate us from God's love.",
    "thought": "No failure, illness, distance, or stretch of time can sever God's love for you. You will never slip out of that safe embrace.",
    "q": "When I read 'nothing can separate us from God's love,' what rises in my heart to say back?",
    "act": "Write this verse on a bookmark or the first page of your notebook to carry with you through the coming season."
  },
  {
    "unit": 8,
    "title": "The Dawn Will Come Again",
    "ref": "Malachi 4:2",
    "query": "Malachi 4:2",
    "verse": "But to you who fear my name shall the sun of righteousness arise with healing in its wings.",
    "thought": "Sunlight does more than brighten the path; it brings warmth and healing. Even on overcast days, remember the sun is still shining above the clouds.",
    "q": "What small, warm moments this month have felt like healing rays of sunlight to me?",
    "act": "Spend five intentional minutes in the sunshine today, soak in its warmth, and whisper a word of thanks."
  },
  {
    "unit": 9,
    "title": "Prayer in the Secret Place",
    "ref": "Matthew 6:6",
    "query": "Matthew 6:6",
    "verse": "But you, when you pray, enter into your inner room, and having shut your door, pray to your Father who is in secret.",
    "thought": "Prayer is not a writing contest performed for an audience. Shut the door, step into an unguarded corner, and speak your truest heart—that is enough.",
    "q": "Do I have a small, quiet corner where I can spend ten minutes completely uninterrupted?",
    "act": "Find a quiet spot today, silence your notifications, and tell God three completely honest sentences."
  },
  {
    "unit": 9,
    "title": "Worship in Spirit and Truth",
    "ref": "John 4:24",
    "query": "John 4:24",
    "verse": "God is spirit, and those who worship him must worship in spirit and truth.",
    "thought": "Worship isn't just singing hymns inside a certain building; it is bringing an unmasked, sincere heart into each day in response to love.",
    "q": "Has my prayer or devotional time slipped into a slightly halfhearted routine lately?",
    "act": "Today, share one small thing with God in the simplest, most natural words—like chatting with a close friend."
  },
  {
    "unit": 9,
    "title": "The Lord Teaches Us to Pray",
    "ref": "Matthew 6:9–10",
    "query": "Matthew 6:9-10",
    "verse": "Our Father in heaven, may your name be kept holy. Let your Kingdom come. Let your will be done on earth as it is in heaven.",
    "thought": "The Lord's Prayer first lifts our eyes to a greater Kingdom and justice, then brings our daily bread and forgiveness before Him one by one.",
    "q": "When my prayers begin with 'Your will be done,' does my anxiety soften a little?",
    "act": "Pray the Lord's Prayer slowly, line by line, and linger for ten seconds on the phrase that touches you most."
  },
  {
    "unit": 9,
    "title": "Ask, and It Will Be Given",
    "ref": "Matthew 7:7",
    "query": "Matthew 7:7",
    "verse": "Ask, and it will be given you. Seek, and you will find. Knock, and it will be opened for you.",
    "thought": "God is not a stingy shopkeeper. So often we go without comfort or strength simply because we keep muscling through alone and forget to ask.",
    "q": "What practical help have I been putting off asking God—or someone around me—for?",
    "act": "Write down the one thing you most need help with right now, and honestly hand it over to God."
  },
  {
    "unit": 9,
    "title": "The Spirit Intercedes for Us",
    "ref": "Romans 8:26",
    "query": "Romans 8:26",
    "verse": "We don't know how to pray as we ought. But the Spirit himself makes intercession for us with groanings which can't be uttered.",
    "thought": "Sometimes grief or exhaustion leaves us without a single complete sentence. Don't worry—our Father completely understands even your silence and your sighs.",
    "q": "When I have no idea how to pray, am I willing simply to sit quietly in His presence?",
    "act": "Even if words won't come today, spend three quiet minutes simply resting beside the Lord."
  },
  {
    "unit": 9,
    "title": "Pray Without Ceasing",
    "ref": "Colossians 4:2",
    "query": "Colossians 4:2",
    "verse": "Continue steadfastly in prayer, watching in it with thanksgiving.",
    "thought": "Praying constantly doesn't mean walking around with your eyes shut all day; it means keeping a quiet running conversation with God while waiting for the bus, washing dishes, or pausing between tasks.",
    "q": "Which small pause in my day—commuting, making tea, or taking a walk—could best become a moment of prayer?",
    "act": "Each time you wait at a red light or for a page to load today, silently say, 'Thank You, Lord.'"
  },
  {
    "unit": 9,
    "title": "Listening to the Still Small Voice",
    "ref": "1 Kings 19:12",
    "query": "1 Kings 19:12",
    "verse": "After the fire came a still small voice.",
    "thought": "God does not always speak inside dramatic spectacles; many of His deepest nudges surface gently only when we turn down the background noise.",
    "q": "Has my life been so crowded with noise lately that I can no longer hear quiet reminders inside?",
    "act": "Set aside ten quiet minutes today with no music, no podcasts, and no videos."
  },
  {
    "unit": 9,
    "title": "Listening to His Word",
    "ref": "Psalm 119:11",
    "query": "Psalm 119:11",
    "verse": "I have hidden your word in my heart, that I might not sin against you.",
    "thought": "Memorizing a good verse is like tucking a small lantern inside your heart. When confusion or anger suddenly strikes, it flickers on right when you need it.",
    "q": "Which Bible verse do I love most and recall most often right now?",
    "act": "Memorize one short verse today, and recite it once before sleep without looking at your phone."
  },
  {
    "unit": 9,
    "title": "Longing to Meet the Lord",
    "ref": "Psalm 63:1",
    "query": "Psalm 63:1",
    "verse": "God, you are my God. I will earnestly seek you. My soul thirsts for you. My flesh longs for you, in a dry and weary land, where there is no water.",
    "thought": "Spiritual dryness doesn't mean you are far from God; it works like thirst reminding us to drink. Come back to the spring early and drink slowly.",
    "q": "How long has it been since I read Scripture simply to be with the Lord rather than looking for a quick fix?",
    "act": "Choose one Psalm today and read it aloud simply to savor it, with no agenda at all."
  },
  {
    "unit": 9,
    "title": "Lifting Our Eyes to the Hills",
    "ref": "Psalm 121:1–2",
    "query": "Psalm 121:1-2",
    "verse": "I will lift up my eyes to the hills. Where does my help come from? My help comes from Yahweh, who made heaven and earth.",
    "thought": "Staring down at the mud around our feet makes pessimism grow fast. Choosing to lift our eyes to the sky and hills opens both our perspective and our faith.",
    "q": "What problem have I been staring down at today while forgetting to look up to a wider horizon?",
    "act": "Step to a window or go outside and gaze up at distant buildings or drifting clouds for thirty seconds."
  },
  {
    "unit": 9,
    "title": "Entering His Gates with Thanksgiving",
    "ref": "Psalm 100:4",
    "query": "Psalm 100:4",
    "verse": "Enter into his gates with thanksgiving, and into his courts with praise.",
    "thought": "Complaining locks the heart tighter and tighter; gratitude opens a window so sunlight and fresh air can flow back into the room.",
    "q": "What one thing worth giving thanks for can open my prayer today?",
    "act": "Before you pray, name three thank-yous—even something as simple as 'my breakfast was warm today.'"
  },
  {
    "unit": 9,
    "title": "Faithfully Watching in Prayer for Others",
    "ref": "1 Timothy 2:1",
    "query": "1 Timothy 2:1",
    "verse": "I exhort therefore, first of all, that petitions, prayers, intercessions, and givings of thanks be made for all men.",
    "thought": "Praying for others pulls us out of the small circle of our own worries and teaches us to see the world and the people around us with gentler, wider eyes.",
    "q": "Which friend, colleague, or community group deserves two minutes of my prayers today?",
    "act": "Choose one friend to pray for sincerely, then send them a simple message: 'Thought of you today.'"
  },
  {
    "unit": 9,
    "title": "Prayer and Honest Action",
    "ref": "Nehemiah 2:4–5",
    "query": "Nehemiah 2:4-5",
    "verse": "So I prayed to the God of heaven. I said to the king, 'If it pleases the king...'",
    "thought": "In a pivotal meeting, Nehemiah prayed silently for a brief moment—and then spoke up with courage. Prayer and practical action have always been two sides of the same coin.",
    "q": "Before an important conversation or task today, am I willing to pause for a silent prayer before speaking?",
    "act": "Before hitting 'send' on an important message next time, pause one second to pray for wisdom."
  },
  {
    "unit": 9,
    "title": "Singing to the Lord at Dawn",
    "ref": "Psalm 5:3",
    "query": "Psalm 5:3",
    "verse": "Yahweh, in the morning you will hear my voice. In the morning I will lay my requests before you, and will watch expectantly.",
    "thought": "Whatever claims your thoughts in the very first moments of morning often sets the tone for the whole day. Lay your heart before Him first, before opening your to-do list.",
    "q": "During the first five minutes after I wake up, do I usually reach for my phone or gather my heart first?",
    "act": "Tomorrow morning, glance at the day's verse before opening any social media app."
  },
  {
    "unit": 9,
    "title": "Worship That Lifts a Heavy Heart",
    "ref": "Psalm 43:5",
    "query": "Psalm 43:5",
    "verse": "Why are you in despair, my soul? Why are you disturbed within me? Hope in God! For I shall still praise him.",
    "thought": "Sometimes we have to speak gently to our own downcast souls, guiding them out of looping gloom and back into the rhythm of hope and praise.",
    "q": "What is worrying my heart right now, and what steady word of comfort can I speak to myself?",
    "act": "Play one hymn or peaceful instrumental piece that calms your spirit, and listen all the way through."
  },
  {
    "unit": 9,
    "title": "God Delights to Hear Our Cry",
    "ref": "Jeremiah 33:3",
    "query": "Jeremiah 33:3",
    "verse": "Call to me, and I will answer you, and will show you great and difficult things, which you don't know.",
    "thought": "We don't have to pretend we can figure everything out alone. Bringing our thorniest questions to God in prayer often opens angles we never expected to see.",
    "q": "What 'great and difficult' question in my life right now feels completely beyond my own ability to solve?",
    "act": "Write that question down in one or two sentences in your notebook, and keep returning to pray over it each week."
  },
  {
    "unit": 9,
    "title": "Agreed Together in Prayer",
    "ref": "Matthew 18:19–20",
    "query": "Matthew 18:19-20",
    "verse": "For where two or three are gathered together in my name, there I am in the middle of them.",
    "thought": "Solitary devotion is precious, yet gathering with two or three others to read and share often reveals light we would never notice on our own.",
    "q": "How long has it been since I sat down with one or two fellow travelers to talk, read Scripture, and pray for one another?",
    "act": "Invite a trusted friend to share one prayer request alongside catching up the next time you meet."
  },
  {
    "unit": 9,
    "title": "Speaking in Psalms and Hymns",
    "ref": "Ephesians 5:19",
    "query": "Ephesians 5:19",
    "verse": "Speaking to one another in psalms, hymns, and spiritual songs; singing and making melody in your heart to the Lord.",
    "thought": "A well-crafted hymn or beautiful line of Scripture can carry comfort straight to the heart where logic alone falls short.",
    "q": "What lyric or Psalm deeply steadied me during a hard season?",
    "act": "Share that moving lyric or verse with a friend today."
  },
  {
    "unit": 9,
    "title": "The Quiet Heart Prayer Brings",
    "ref": "Psalm 55:22",
    "query": "Psalm 55:22",
    "verse": "Cast your burden on Yahweh, and he will sustain you. He will never allow the righteous to be moved.",
    "thought": "You don't have to haul a four-hundred-pound suitcase the whole length of the journey. Gently set down the weight that makes your shoulders ache, and breathe.",
    "q": "What stress have I been clutching so tightly that it has cost me sleep for days?",
    "act": "Open both palms in a small gesture of letting go, exhale slowly, and say: 'I'm placing this in Your hands for now.'"
  },
  {
    "unit": 9,
    "title": "Opening Our Devotional Eyes",
    "ref": "Psalm 119:18",
    "query": "Psalm 119:18",
    "verse": "Open my eyes, that I may see wondrous things out of your law.",
    "thought": "Reading Scripture just to check off a quota turns dry fast; opening the page wondering, 'What fresh light will I discover today?' changes everything.",
    "q": "What familiar Bible story have I read recently while sensing I haven't quite grasped it deeply yet?",
    "act": "Pick one word from today's reading and reflect quietly on what it means in everyday modern life."
  },
  {
    "unit": 9,
    "title": "Asking for a Clean Heart",
    "ref": "Psalm 51:10",
    "query": "Psalm 51:10",
    "verse": "Create in me a clean heart, O God. Renew a right spirit within me.",
    "thought": "The soul is much like a window—it naturally gathers dust and hurt over time. Wiping it clean regularly lets sunlight pour brightly back in.",
    "q": "What resentment, comparison, or dust has settled on my heart lately that needs a gentle cleaning?",
    "act": "Write honestly in your journal about one heavy feeling you want to release, and pray for fresh lightness."
  },
  {
    "unit": 9,
    "title": "Unhurried Worship of the Creator",
    "ref": "Psalm 19:1",
    "query": "Psalm 19:1",
    "verse": "The heavens declare the glory of God. The expanse shows his handiwork.",
    "thought": "Every sunset glow and passing breeze quietly speaks of order and beauty. Stepping outside for a walk is worship without needing a single word.",
    "q": "How long has it been this week since I really looked at a tree, a flower, or the evening sky?",
    "act": "Take five minutes outdoors today simply to notice the colors and sounds of the natural world."
  },
  {
    "unit": 9,
    "title": "Drawing Near to the Throne of Grace",
    "ref": "Hebrews 4:16",
    "query": "Hebrews 4:16",
    "verse": "Let's therefore draw near with boldness to the throne of grace, that we may receive mercy and may find grace for help in time of need.",
    "thought": "Coming before God requires no appointment and no formal attire. We come boldly, like walking right through the front door of home, to receive timely help.",
    "q": "Do I sometimes feel like I've messed up too much lately to feel comfortable praying?",
    "act": "Remind yourself: it is precisely because we are imperfect that we need to return to grace."
  },
  {
    "unit": 9,
    "title": "Keeping Quietness Amid Busyness",
    "ref": "Luke 5:16",
    "query": "Luke 5:16",
    "verse": "But he withdrew himself into the desert and prayed.",
    "thought": "The more people crowded around Jesus and the fuller His schedule grew, the more deliberately He slipped away to quiet places to pray and be restored.",
    "q": "When life gets busiest, is my own rest and quiet time the first thing I cut?",
    "act": "On your busiest day this week, intentionally carve out five minutes at lunch to close your eyes in silence."
  },
  {
    "unit": 9,
    "title": "Praying for Love and Courage",
    "ref": "Ephesians 3:16–17",
    "query": "Ephesians 3:16-17",
    "verse": "That he would grant you, according to the riches of his glory, that you may be strengthened with power through his Spirit in the inner person.",
    "thought": "Physical energy wears thin during busy stretches, while inner strength needs to be refilled regularly from the deep root of love.",
    "q": "What kind of inner strength do I most need today—patience, courage, or peace?",
    "act": "Write one short morning prayer asking specifically for the strength you need most right now."
  },
  {
    "unit": 9,
    "title": "Remembering Those Who Suffer",
    "ref": "Hebrews 13:3",
    "query": "Hebrews 13:3",
    "verse": "Remember those who are in bonds, as bound with them, and those who are ill-treated, since you are also in the body.",
    "thought": "Even when we cannot fix every hardship near or far, sincere remembrance and empathy keep our humanity warm.",
    "q": "What vulnerable situation in the news or in my own community needs me not to grow indifferent?",
    "act": "Pause for one quiet minute of prayer on behalf of a person or group enduring suffering right now."
  },
  {
    "unit": 9,
    "title": "Asking the Lord to Number Our Days",
    "ref": "Psalm 39:4",
    "query": "Psalm 39:4",
    "verse": "Yahweh, show me my end, what is the measure of my days. Let me know how frail I am.",
    "thought": "Facing how brief life is doesn't lead to despair; it wakes us up to live today authentically instead of pushing love and apologies off until tomorrow.",
    "q": "If today truly is precious, what words have I been delaying that need to be spoken?",
    "act": "Say the 'thank you' or 'I miss you' you have been meaning to share with someone today."
  },
  {
    "unit": 9,
    "title": "Praising with a Voice of Faith",
    "ref": "Psalm 145:1–2",
    "query": "Psalm 145:1-2",
    "verse": "Every day I will praise you. I will extol your name forever and ever.",
    "thought": "Praise isn't something switched on only when life deals a lucky hand. Making gratitude and praise a daily habit slowly builds a heart whose hope is hard to steal.",
    "q": "Looking back over the past thirty days, what small step of growth is worth noticing?",
    "act": "Open your daily devotional log, re-read one earlier note, and whisper a word of thanks."
  },
  {
    "unit": 9,
    "title": "Giving Glory to the Lord",
    "ref": "Psalm 115:1",
    "query": "Psalm 115:1",
    "verse": "Not to us, Yahweh, not to us, but to your name give glory, for your loving kindness, and for your truth's sake.",
    "thought": "After working hard to finish something well, pausing to thank every bit of help and grace along the way keeps the heart grounded and humble.",
    "q": "In something that went well lately, whose help should I pause and thank?",
    "act": "Offer a sincere thank-you to someone who helped you complete a task smoothly."
  },
  {
    "unit": 9,
    "title": "Waiting Quietly for a New Page",
    "ref": "Psalm 130:5",
    "query": "Psalm 130:5",
    "verse": "I wait for Yahweh. My soul waits. I hope in his word.",
    "thought": "Like a night watchman waiting steadily for daybreak, faithful prayer always carries a quiet, hope-filled expectancy.",
    "q": "What am I quietly waiting for right now?",
    "act": "Gently close today's page and meet tomorrow with steady expectation."
  },
  {
    "unit": 10,
    "title": "A Cheerful Heart Is Good Medicine",
    "ref": "Proverbs 17:22",
    "query": "Proverbs 17:22",
    "verse": "A cheerful heart makes good medicine, but a crushed spirit dries up the bones.",
    "thought": "Lighthearted humor and genuine laughter have real healing power for both body and mind. Life already gives us plenty to be serious about—don't forget to leave room for laughter.",
    "q": "What small moment recently made me burst out in genuine laughter?",
    "act": "Intentionally share a warm, lighthearted moment from your day with someone nearby."
  },
  {
    "unit": 10,
    "title": "Count All His Benefits",
    "ref": "Psalm 103:1",
    "query": "Psalm 103:1",
    "verse": "Praise Yahweh, my soul! All that is within me, praise his holy name!",
    "thought": "Sometimes a heavy heart doesn't mean nothing good is happening—we're just in the habit of magnifying what's missing and shrinking what we've been given. Try deliberately shifting your focus back.",
    "q": "Right now, what are five blessings quietly working well around me that I usually overlook?",
    "act": "Write down three things in your health, surroundings, or relationships that are working well and thank God for them."
  },
  {
    "unit": 10,
    "title": "Offering a Sacrifice of Thanksgiving",
    "ref": "Psalm 50:23",
    "query": "Psalm 50:23",
    "verse": "Whoever offers the sacrifice of thanksgiving glorifies me.",
    "thought": "It's easy to be thankful when the skies are clear, but intentionally giving thanks on an ordinary Tuesday afternoon can light up an otherwise unremarkable day.",
    "q": "In the midst of this very ordinary day, what one moment deserves a quiet word of thanks?",
    "act": "Pause for thirty seconds to give thanks for a meal you ate or a cup of water you drank today."
  },
  {
    "unit": 10,
    "title": "This Day the Lord Has Made",
    "ref": "Psalm 118:24",
    "query": "Psalm 118:24",
    "verse": "This is the day that Yahweh has made. We will rejoice and be glad in it!",
    "thought": "We often postpone joy until 'this project wraps up,' 'I switch jobs,' or 'vacation finally starts.' Yet today itself is already a gift.",
    "q": "If I don't wait for the next milestone, what can I celebrate today?",
    "act": "Hold a tiny celebration today: light a scented candle or savor a favorite little treat."
  },
  {
    "unit": 10,
    "title": "The Lord Is My Strength",
    "ref": "Psalm 28:7",
    "query": "Psalm 28:7",
    "verse": "Yahweh is my strength and my shield. My heart has trusted in him, and I am helped. Therefore my heart greatly rejoices. With my song I will thank him.",
    "thought": "True gladness isn't pretending everything is fine—it's the deep relief and lightness that come after experiencing what it means to be helped.",
    "q": "What difficult knot recently unraveled more smoothly than I expected?",
    "act": "Write that small story of things working out in your journal so you can reread it the next time you worry."
  },
  {
    "unit": 10,
    "title": "Mouths Filled with Laughter",
    "ref": "Psalm 126:2",
    "query": "Psalm 126:2",
    "verse": "When our mouth was filled with laughter, and our tongue with singing, they said among the nations, 'Yahweh has done great things for them!'",
    "thought": "The peace and warmth that remain on your face after weathering a storm often speak more clearly about the beauty of faith than any long explanation ever could.",
    "q": "Whose smile or easygoing spirit often feels deeply healing to be around?",
    "act": "Compliment a friend today who regularly brings warm laughter to the people around them."
  },
  {
    "unit": 10,
    "title": "Contentment and Gratitude Side by Side",
    "ref": "Hebrews 13:5",
    "query": "Hebrews 13:5",
    "verse": "Be free from the love of money, content with such things as you have.",
    "thought": "Comparison keeps its eyes fixed on what others have and what I lack; gratitude opens our eyes to notice how much is already in our hands.",
    "q": "If I didn't buy a single nonessential item today, what genuine need would still be missing from my life?",
    "act": "Tidy one corner of your closet or bookshelf, give thanks for what you own, and set aside an item you can share."
  },
  {
    "unit": 10,
    "title": "Turning Mourning into Dancing",
    "ref": "Psalm 30:11",
    "query": "Psalm 30:11",
    "verse": "You have turned my mourning into dancing for me. You have removed my sackcloth, and clothed me with gladness.",
    "thought": "Your life story will not stay stuck on its saddest chapter. Leave a little trust for the pages still ahead—grace is often waiting just around the bend.",
    "q": "Is there a past hurt I once thought I could never move past that now feels noticeably lighter?",
    "act": "Thank your past self for not giving up on life along the way."
  },
  {
    "unit": 10,
    "title": "Enjoying the Good Gifts Given",
    "ref": "Ecclesiastes 3:12–13",
    "query": "Ecclesiastes 3:12-13",
    "verse": "I know that there is nothing better for them than to rejoice, and to do good as long as they live. Also that everyone should eat and drink, and enjoy good in all their labor, is the gift of God.",
    "thought": "Enjoying a thoughtfully prepared meal, a good movie, or warm afternoon sunlight is nothing to feel guilty about. It is God's gracious reward for hardworking people.",
    "q": "How long has it been since I enjoyed restful leisure without a trace of guilt?",
    "act": "Today, give your full attention to a favorite food or drink—eat slowly, sip slowly, and truly enjoy it."
  },
  {
    "unit": 10,
    "title": "Never Stingy with Thanks",
    "ref": "1 Thessalonians 1:2",
    "query": "1 Thessalonians 1:2",
    "verse": "We always give thanks to God for all of you, mentioning you in our prayers.",
    "thought": "Don't save 'I'm so glad you're in my life' for graduations or farewells. While everyone is still here today, send your gratitude out right away.",
    "q": "Who comes to mind right now as someone I haven't thanked in far too long?",
    "act": "Take one minute right now to send that person a short, heartfelt message of thanks."
  },
  {
    "unit": 10,
    "title": "The Joy of the Lord Is Strength",
    "ref": "Nehemiah 8:10",
    "query": "Nehemiah 8:10",
    "verse": "Don't be grieved, for the joy of Yahweh is your strength.",
    "thought": "Driving yourself forward purely on guilt and obligation quickly leads to burnout. Joy that grows from within is the most enduring fuel we have.",
    "q": "What things do I genuinely love doing that have been put completely on hold because life got too busy?",
    "act": "Carve out thirty minutes this week to return to a simple hobby that purely nourishes your joy."
  },
  {
    "unit": 10,
    "title": "A Cup That Overflows",
    "ref": "Psalm 23:5",
    "query": "Psalm 23:5",
    "verse": "You have anointed my head with oil. My cup runs over.",
    "thought": "Notice the image of overflowing: the cup is filled first, and only then does it naturally spill out to care for those nearby. Don't forget to let yourself be nourished first.",
    "q": "How full does my 'cup' feel today, and what does it need to be refilled?",
    "act": "Do one small, healthy thing that recharges your own battery first—a short nap, a walk, or a few pages of a good book."
  },
  {
    "unit": 10,
    "title": "Finding Fullness in God",
    "ref": "Psalm 16:11",
    "query": "Psalm 16:11",
    "verse": "You will show me the path of life. In your presence is fullness of joy. In your right hand there are pleasures forever more.",
    "thought": "Outside thrills are like fireworks—bright for a second, then gone. Deep contentment is like the glow of a fireplace, warming you quietly and steadily for hours.",
    "q": "Which quick thrills amuse me for a moment, only to leave me feeling emptier afterward?",
    "act": "Replace mindless scrolling with one warm, lasting activity—a walk, a letter, or unhurried time with someone."
  },
  {
    "unit": 10,
    "title": "Gratitude Amid Imperfection",
    "ref": "James 1:17",
    "query": "James 1:17",
    "verse": "Every good gift and every perfect gift is from above, coming down from the Father of lights.",
    "thought": "The gifts we take most for granted—sight, hearing, our hands, fresh ideas, close friends—all come freely from the Father of lights.",
    "q": "Which everyday sense or ability that I rarely notice am I willing to thank God for today?",
    "act": "Close your eyes for ten seconds, listen to the sounds around you, and give thanks for the gift of hearing."
  },
  {
    "unit": 10,
    "title": "Singing of Enduring Love",
    "ref": "Psalm 136:1",
    "query": "Psalm 136:1",
    "verse": "Give thanks to Yahweh, for he is good, for his loving kindness endures forever.",
    "thought": "Psalm 136 repeats 'his loving kindness endures forever' twenty-six times. Some truths deserve to be gently spoken to our hearts every single day.",
    "q": "If I added a repeating refrain to my journal today, what line would I write?",
    "act": "Repeat one simple sentence of gratitude three times slowly and let your heart settle."
  },
  {
    "unit": 10,
    "title": "Meeting Change with Grace",
    "ref": "Ecclesiastes 7:14",
    "query": "Ecclesiastes 7:14",
    "verse": "In the day of prosperity be joyful, and in the day of adversity consider.",
    "thought": "Fully giving thanks in good seasons without growing proud, and pausing to reflect in hard seasons without giving up hope—that is a remarkably balanced and gentle way to live.",
    "q": "Does this recent season lean more toward ease or testing, and how can I respond well right where I am?",
    "act": "In your journal, note one thing you're grateful for and one thing you're learning in today's circumstances."
  },
  {
    "unit": 10,
    "title": "Joy Filled with Hope",
    "ref": "Psalm 107:1",
    "query": "Psalm 107:1",
    "verse": "Give thanks to Yahweh, for he is good, for his loving kindness endures forever!",
    "thought": "Through every journey, wrong turn, and rescue, people eventually discover the same unchanging backdrop beneath it all: goodness and steadfast love.",
    "q": "Looking back over this year, which detour I once thought was a wrong turn ended up bringing an unexpected gift?",
    "act": "Write a line to yourself: 'Thank you, past me, for not giving up.'"
  },
  {
    "unit": 10,
    "title": "Sharing the Joy",
    "ref": "Philippians 2:17–18",
    "query": "Philippians 2:17-18",
    "verse": "In the same way, you also should be glad, and rejoice with me.",
    "thought": "Joy kept locked away by itself slowly fades, but joy shared with friends often doubles and grows amidst mutual laughter.",
    "q": "What small happiness from today can I easily pass along to family or a close friend?",
    "act": "Send a photo of a lovely sky or a good meal you saw today to someone dear to you."
  },
  {
    "unit": 10,
    "title": "Overflowing with Thankfulness",
    "ref": "Colossians 2:7",
    "query": "Colossians 2:7",
    "verse": "Rooted and built up in him and established in the faith, even as you were taught, abounding in it in thanksgiving.",
    "thought": "Maturity doesn't make us pickier—the more clearly we see how precious life is, the more it grows a spacious, grateful heart within us.",
    "q": "As the years pass, have I found myself growing quicker to spot flaws than before?",
    "act": "Take one complaint that comes to mind today and practice reframing it from an angle of appreciation."
  },
  {
    "unit": 10,
    "title": "A Song of Thanksgiving",
    "ref": "Psalm 92:1–2",
    "query": "Psalm 92:1-2",
    "verse": "It is a good thing to give thanks to Yahweh, to sing praises to your name, Most High; to proclaim your loving kindness in the morning, and your faithfulness every night, with the ten-stringed lute, with the harp, and with the melody of the lyre.",
    "thought": "Welcoming loving kindness in the morning and recounting faithfulness at night acts like a sturdy pair of bookends, keeping each day from scattering everywhere.",
    "q": "What hope did I begin this morning with, and what gratitude can I carry home tonight?",
    "act": "Before sleeping tonight, spend one quiet minute recalling two good things you encountered today."
  },
  {
    "unit": 10,
    "title": "A Small Celebration of What Is Yours",
    "ref": "Psalm 16:5–6",
    "query": "Psalm 16:5-6",
    "verse": "The lines have fallen to me in pleasant places. Yes, I have a good inheritance.",
    "thought": "You don't have to envy someone else's larger field. Look closely at the patch of ground marked out for you—quiet, tender wildflowers are already blooming there.",
    "q": "What 'pleasant places' already exist within my current city, work, and circle of relationships?",
    "act": "Write down three specific reasons you appreciate the life you're living right now."
  },
  {
    "unit": 10,
    "title": "A Cheerful Giver",
    "ref": "2 Corinthians 9:7",
    "query": "2 Corinthians 9:7",
    "verse": "Let each one give according as they have determined in their heart, not grudgingly or under compulsion, for God loves a cheerful giver.",
    "thought": "Whether you're giving time, a listening ear, or money, when it comes from a willing heart rather than guilt or pressure, both giver and receiver feel the joy.",
    "q": "What recent favor did I agree to reluctantly while feeling drained or conflicted inside?",
    "act": "Before saying yes next time, check your real capacity and choose small acts of kindness you can give gladly."
  },
  {
    "unit": 10,
    "title": "Praise Opens the Heart",
    "ref": "Psalm 34:1",
    "query": "Psalm 34:1",
    "verse": "I will bless Yahweh at all times. His praise will always be in my mouth.",
    "thought": "We casually gripe about the weather, traffic, and other people, yet even a small shift in our everyday speech can brighten the mood of an entire room.",
    "q": "Lately, do my catchphrases lean more toward warmth and gratitude, or irritation and resignation?",
    "act": "Practice saying 'This is so annoying' one less time today—try 'Let me take a short break and handle this' instead."
  },
  {
    "unit": 10,
    "title": "Seeing Grace in Everything",
    "ref": "Ephesians 5:20",
    "query": "Ephesians 5:20",
    "verse": "Always give thanks concerning all things in the name of our Lord Jesus Christ to God, even the Father.",
    "thought": "Gratitude is like a pair of glasses that need wiping clean every day. Once you put them on, even a busy routine reveals gentle sparks of light tucked between the hours.",
    "q": "If I put on 'gratitude glasses' today, what ordinary detail suddenly starts to shine?",
    "act": "Pick one everyday tool or object that served you smoothly today and give thanks for the people who made and maintained it."
  },
  {
    "unit": 10,
    "title": "Peace from the Inside Out",
    "ref": "Colossians 3:15",
    "query": "Colossians 3:15",
    "verse": "And let the peace of Christ rule in your hearts... and be thankful.",
    "thought": "In the original language, 'rule' carries the image of an umpire in a game. Let peace be your umpire—whenever a choice leaves you growing more anxious and restless, pause and check in.",
    "q": "Regarding a decision I'm currently weighing, does my heart feel steady and peaceful, or tight and rushed?",
    "act": "Write 'Let peace be the umpire' in your journal and use that phrase to check your pace today."
  },
  {
    "unit": 10,
    "title": "Cherishing Present Encounters",
    "ref": "Romans 1:8",
    "query": "Romans 1:8",
    "verse": "First, I thank my God through Jesus Christ for all of you, that your faith is proclaimed throughout the whole world.",
    "thought": "Paul habitually opened his letters by thanking God for the good in people before addressing any problems. When we notice the light in someone first, the relationship gains strength to move forward.",
    "q": "In an upcoming conversation, what good quality in the other person can I affirm first?",
    "act": "Before getting down to business with a collaborator today, offer one specific word of appreciation."
  },
  {
    "unit": 10,
    "title": "Rejoicing in Growth",
    "ref": "3 John 1:4",
    "query": "3 John 1:4",
    "verse": "I have no greater joy than this: to hear about my children walking in truth.",
    "thought": "Some of the deepest joy we ever know comes from watching the people we care about grow healthier, more honest, and more courageous.",
    "q": "Who around me has quietly made a good change lately that I can celebrate with them?",
    "act": "Tell that friend: 'I've noticed how much steadier and stronger you've been lately!'"
  },
  {
    "unit": 10,
    "title": "Never Hesitating to Express Love",
    "ref": "Song of Solomon 2:10",
    "query": "Song of Solomon 2:10",
    "verse": "Rise up, my love, my beautiful one, and come away!",
    "thought": "Scripture is also full of ardent, graceful, life-giving praise and affection. Courageously voicing appreciation and tenderness is wonderful nourishment for the soul.",
    "q": "Have I been too shy or overly practical to express my genuine admiration?",
    "act": "Offer one sincere word of praise today to a person, a piece of work, or a scene in nature that you love."
  },
  {
    "unit": 10,
    "title": "Memories of Gratitude as Strength",
    "ref": "Psalm 77:11",
    "query": "Psalm 77:11",
    "verse": "I will remember Yahweh's deeds; for I will remember your wonders of old.",
    "thought": "Journaling and recording grace isn't mere nostalgia—it's setting aside an emergency reserve for your future self to pull out and warm up in low seasons.",
    "q": "If I could save one grateful snapshot from this entire year to remember forever, which scene would it be?",
    "act": "Open 'Export Records' on the daily devotional page and save a backup of your heart's memories."
  },
  {
    "unit": 10,
    "title": "Words Sweeter Than Honey",
    "ref": "Psalm 119:103",
    "query": "Psalm 119:103",
    "verse": "How sweet are your words to my taste, sweeter than honey to my mouth!",
    "thought": "Reading words that truly touch the heart is like holding a hint of honey on your tongue—it leaves a soft, sweet aftertaste that lingers all day long.",
    "q": "Which sentence or verse I read recently carried me through the whole week?",
    "act": "Write your favorite line inside the cover of your notebook or set it as a gentle reminder for today."
  },
  {
    "unit": 10,
    "title": "Welcoming a New Season with Joy",
    "ref": "Psalm 98:1",
    "query": "Psalm 98:1",
    "verse": "Sing to Yahweh a new song! For he has done marvelous things.",
    "thought": "Every new season invites a new song. Gather up the past season's weariness with gratitude, and step into tomorrow with light yet steady feet.",
    "q": "What gratitude from the past season am I ready to pack carefully and carry into next month?",
    "act": "Look back on the most memorable moment of the past month and write a single line of blessing over it."
  },
  {
    "unit": 11,
    "title": "Grace for the Humble",
    "ref": "James 4:6",
    "query": "James 4:6",
    "verse": "God resists the proud, but gives grace to the humble.",
    "thought": "Pride closes us off and convinces us we already know everything; humility opens our hands so there is room to keep learning and receiving fresh grace.",
    "q": "In the areas where I'm strongest, where do I most easily slip into quiet pride or stubbornness?",
    "act": "Today, in something you do well, intentionally ask someone: 'Do you think there's an even better way to approach this?'"
  },
  {
    "unit": 11,
    "title": "Blessed Are the Gentle",
    "ref": "Matthew 5:5",
    "query": "Matthew 5:5",
    "verse": "Blessed are the gentle, for they shall inherit the earth.",
    "thought": "Gentleness isn't weakness or a lack of backbone—it is holding real strength while choosing restraint and kindness in how you treat others.",
    "q": "When someone is in a weaker position or makes a mistake, do I remember to soften my edge and respond with kindness?",
    "act": "Keep your tone especially warm and courteous today with customer service staff, clerks, or younger colleagues."
  },
  {
    "unit": 11,
    "title": "Defend the Orphan and the Widow",
    "ref": "Isaiah 1:17",
    "query": "Isaiah 1:17",
    "verse": "Learn to do well. Seek justice. Relieve the oppressed. Defend the fatherless. Plead for the widow.",
    "thought": "True justice is never just a slogan—it is choosing to notice people who are overlooked and doing one small thing more for them within your reach.",
    "q": "Is there someone in my neighborhood or circle quietly facing unfairness who needs another caring pair of eyes?",
    "act": "Learn about one local charity or community support group and consider one small way you could take part."
  },
  {
    "unit": 11,
    "title": "The Example of Washing Feet",
    "ref": "John 13:14",
    "query": "John 13:14",
    "verse": "If I then, the Lord and the Teacher, have washed your feet, you also ought to wash one another's feet.",
    "thought": "In that era, washing feet was the task of the lowest servant. True service is often found in the small details nobody volunteers for, yet everyone is comforted by.",
    "q": "At home or on my team, what small task that nobody wants to do could I quietly step in and cover?",
    "act": "Quietly take care of one unassigned little cleanup or act of help today that won't earn any applause."
  },
  {
    "unit": 11,
    "title": "Quiet, Unannounced Kindness",
    "ref": "Matthew 6:3",
    "query": "Matthew 6:3",
    "verse": "When you do merciful deeds, don't let your left hand know what your right hand does.",
    "thought": "Snapping a photo after lending a hand isn't necessarily wrong—yet once in a while, trying to help without leaving a single trace makes the soul feel remarkably clear.",
    "q": "When I do something good, how much of me is secretly hoping to be noticed and praised?",
    "act": "Do one small act of kindness this week without letting anyone know it came from you."
  },
  {
    "unit": 11,
    "title": "Honest and Impartial",
    "ref": "Proverbs 18:5",
    "query": "Proverbs 18:5",
    "verse": "To respect the person of the wicked is not good, nor to deprive the innocent of justice.",
    "thought": "Fairness can occasionally disappoint people we know well, yet it protects the most precious thing a community has: trust. Keep a backbone in your principles and respect in your tone.",
    "q": "When friendship and principle tug in opposite directions, how can I stay honest without being harsh?",
    "act": "In one discussion today, refrain from taking sides based on closeness and calmly list the facts for both views."
  },
  {
    "unit": 11,
    "title": "Gladly Showing Mercy",
    "ref": "Matthew 25:40",
    "query": "Matthew 25:40",
    "verse": "Most certainly I tell you, because you did it to one of the least of these my brothers, you did it to me.",
    "thought": "Treating the most ordinary person around you—especially someone who can never pay you back—with genuine care is, in Jesus' eyes, the same as welcoming him directly.",
    "q": "Do I ever catch myself subconsciously calculating whether someone is 'useful' to me before deciding how warmly to treat them?",
    "act": "Smile sincerely and help a stranger or an elder today with zero expectation of anything in return."
  },
  {
    "unit": 11,
    "title": "Clothed with Humility to Serve",
    "ref": "1 Peter 5:5",
    "query": "1 Peter 5:5",
    "verse": "All of you, clothe yourselves with humility and subject yourselves to one another.",
    "thought": "To 'clothe yourself' or 'gird yourself' pictures a servant rolling up their sleeves to get to work. Humility isn't polite talk alone—it's rolling up your sleeves to work alongside someone.",
    "q": "When opinions hit a stalemate, am I willing to lower my pride first and look for a win-win path forward?",
    "act": "Offer to clear a busy colleague's or family member's workspace, or bring them a glass of water unasked."
  },
  {
    "unit": 11,
    "title": "Honoring the Overlooked",
    "ref": "Luke 14:13",
    "query": "Luke 14:13",
    "verse": "When you make a feast, invite the poor, the disabled, the lame, and the blind.",
    "thought": "True generosity doesn't wait to be invited back before reaching out. Save your warmth for the person least likely to receive an invitation.",
    "q": "Has my social circle grown so similar to me that I rarely connect with people from different backgrounds?",
    "act": "Take extra time today to listen to the real story of someone whose life experience is very different from yours."
  },
  {
    "unit": 11,
    "title": "Justice Like a River",
    "ref": "Amos 5:24",
    "query": "Amos 5:24",
    "verse": "But let justice roll on like rivers, and righteousness like a mighty stream.",
    "thought": "Faith shrinks quickly if it only cares about personal comfort. Caring about justice and truth anchors our souls deeply to the real world around us.",
    "q": "For me personally, what does 'living out fairness in everyday life' actually look like?",
    "act": "Whether in line, in traffic, or in online comments today, refuse to cut corners and respect the shared order."
  },
  {
    "unit": 11,
    "title": "Do Not Boast About Tomorrow",
    "ref": "Proverbs 27:1",
    "query": "Proverbs 27:1",
    "verse": "Don't boast about tomorrow; for you don't know what a day may bring forth.",
    "thought": "This reminds us to approach the unknown with humility—no bragging, no speaking as if unheld outcomes are guaranteed. Always leave room for reverence and tenderness toward tomorrow.",
    "q": "Have I made any promise or judgment sounding far too certain and leaving too little grace or flexibility?",
    "act": "When discussing future plans today, practice saying: 'I'll do my best to prepare in that direction.'"
  },
  {
    "unit": 11,
    "title": "Willing to Say 'I Don't Know'",
    "ref": "Psalm 131:1",
    "query": "Psalm 131:1",
    "verse": "Yahweh, my heart isn't haughty, nor my eyes lofty; nor do I concern myself with great matters, or things too wonderful for me.",
    "thought": "The world is full of mysteries we haven't figured out yet. Calmly saying 'I'm not sure yet—I'm still learning' is a deeply grounded kind of humility.",
    "q": "Have I ever pretended to know something just to save face, and missed a genuine chance to learn?",
    "act": "Openly admit one thing you don't understand today and sincerely ask someone to teach you."
  },
  {
    "unit": 11,
    "title": "Kindness to Creatures and the Earth",
    "ref": "Proverbs 12:10",
    "query": "Proverbs 12:10",
    "verse": "The righteous respect the life of their animals, but the tender mercies of the wicked are cruel.",
    "thought": "Genuine gentleness reaches all of creation—the small living creatures around us, trees, our neighborhoods, and the earth's resources.",
    "q": "In reducing waste, caring for the environment, or treating nature gently, what one small step can I take today?",
    "act": "Bring a reusable water bottle or shopping bag when you head out today to skip one single-use item."
  },
  {
    "unit": 11,
    "title": "Willingly Serving One Another",
    "ref": "Galatians 5:13",
    "query": "Galatians 5:13",
    "verse": "Through love be servants to one another.",
    "thought": "True freedom isn't 'I can do whatever I please and no one can stop me.' It is the freedom to love—willing to set yourself aside to build someone else up.",
    "q": "Which small corner of the time and freedom I currently have am I willing to use to bless someone else?",
    "act": "Spend fifteen minutes helping a friend or family member untangle a frustrating little task."
  },
  {
    "unit": 11,
    "title": "Staying Clearheaded with Influence",
    "ref": "Proverbs 29:2",
    "query": "Proverbs 29:2",
    "verse": "When the righteous thrive, the people rejoice; but when the wicked rule, the people groan.",
    "thought": "Every one of us has a circle of influence—in our family, club, or workplace. Let the places you inhabit feel a little lighter and safer because of your integrity.",
    "q": "Inside my circle of influence, do people feel more at ease or more tense because I'm there?",
    "act": "Help ease the tension or lend quiet support to a nervous teammate today."
  },
  {
    "unit": 11,
    "title": "Where Mercy and Truth Meet",
    "ref": "Psalm 85:10",
    "query": "Psalm 85:10",
    "verse": "Mercy and truth meet together. Righteousness and peace have kissed each other.",
    "thought": "Principle without love turns cold and rigid; love without principle turns into indulgence. This poetic line paints the most gracious balance imaginable.",
    "q": "In a current dilemma, am I leaning too harshly toward rigidity or too loosely toward compromise?",
    "act": "Think through one practical option that honors both honest principles and genuine respect for the person."
  },
  {
    "unit": 11,
    "title": "Persuading Gently, Never Forcing",
    "ref": "2 Timothy 2:24",
    "query": "2 Timothy 2:24",
    "verse": "The Lord's servant must not quarrel, but be gentle toward all, able to teach, patient.",
    "thought": "Even when you believe truth is on your side, shouting or shaming never wins the right to force someone down. Patience and gentleness are far more persuasive.",
    "q": "When I face someone whose view is completely opposite to mine, how can I remain gentle without losing my convictions?",
    "act": "When you come across a conflicting viewpoint online today, hold back from leaving a sharp or sarcastic reply."
  },
  {
    "unit": 11,
    "title": "Compassion for the Poor",
    "ref": "Proverbs 19:17",
    "query": "Proverbs 19:17",
    "verse": "Whoever has pity on the poor lends to Yahweh, who will reward them for what they have done.",
    "thought": "Scripture pays close attention to how we treat those who need help right now. Compassion doesn't have to mean a huge donation—presence that honors someone's dignity is just as precious.",
    "q": "How long has it been since I tangibly supported a local charity or an urgent need around me?",
    "act": "Look over your budget for this month and make one tangible act of generous sharing within your means."
  },
  {
    "unit": 11,
    "title": "Setting Aside Superiority",
    "ref": "1 Corinthians 4:7",
    "query": "1 Corinthians 4:7",
    "verse": "For who makes you different? And what do you have that you didn't receive?",
    "thought": "Health, intelligence, a supportive environment, and open doors—trace them to their root and nearly all of them are gifts received. Once that sinks in, pride melts on its own.",
    "q": "What strength I tend to take for granted was actually shaped by many people pouring into me?",
    "act": "Write down in your journal the name of a teacher or mentor who once lifted you up and invested in you."
  },
  {
    "unit": 11,
    "title": "Guarding the Tongue from Harm",
    "ref": "James 3:5",
    "query": "James 3:5",
    "verse": "So the tongue is also a little member, and boasts great things. See how a small fire can spread to a large forest!",
    "thought": "In the digital age, one careless jab or forwarded rumor can ignite an entire forest in a second. Guarding both tongue and keyboard is a lifelong discipline.",
    "q": "In group chats or comment threads this week, did I nearly toss a tiny spark onto dry brush?",
    "act": "Before replying to a heated message today, ask yourself: 'Is this putting out a fire or adding kindling?'"
  },
  {
    "unit": 11,
    "title": "Humbly Receiving Help",
    "ref": "John 13:8",
    "query": "John 13:8",
    "verse": "Jesus answered him, 'If I don't wash you, you have no part with me.'",
    "thought": "Sometimes humility isn't only about stepping in to help others—it is also about lowering our head when we're tired and letting someone help us.",
    "q": "Do I secretly feel embarrassed to ask for help, insisting on swallowing every burden alone?",
    "act": "Practice graciously and warmly accepting one kind offer of help sent your way today."
  },
  {
    "unit": 11,
    "title": "No Favoritism Toward Status",
    "ref": "Proverbs 28:21",
    "query": "Proverbs 28:21",
    "verse": "To show partiality is not good; yet for a piece of bread a person will do wrong.",
    "thought": "Don't trade your conscience for a quick shortcut or pressure from status. Keeping a clear, uncompromised heart gives you a freedom no price can buy.",
    "q": "Has any small temptation lately nudged me to bend my honesty just a little?",
    "act": "Stick with one 'play by the rules and tell the truth' choice today, even if it costs a few extra minutes."
  },
  {
    "unit": 11,
    "title": "Learning to Truly Listen to the Vulnerable",
    "ref": "Proverbs 31:8–9",
    "query": "Proverbs 31:8-9",
    "verse": "Open your mouth for the mute, in the cause of all who are left desolate. Open your mouth, judge righteously, and serve justice to the poor and needy.",
    "thought": "The quietest voices are the easiest to overlook in a meeting or in society. Making ten seconds of room for a quieter person to speak is its own form of advocacy.",
    "q": "In group discussions, have I helped hold open space for teammates who hesitate to speak up?",
    "act": "At your next meeting or small group, gently ask a quieter friend: 'What do you think?'"
  },
  {
    "unit": 11,
    "title": "Becoming a Gentle Bridge",
    "ref": "Ephesians 4:2–3",
    "query": "Ephesians 4:2-3",
    "verse": "With all lowliness and humility, with patience, bearing with one another in love, being eager to keep the unity of the Spirit in the bond of peace.",
    "thought": "Breaking a relationship takes only a second, while guarding unity takes eager, daily care. That patience is worth a lifetime.",
    "q": "Which relationship or group right now needs a little extra peace-keeping effort from me?",
    "act": "Reach out warmly to a member of a group who has seemed a bit distant lately."
  },
  {
    "unit": 11,
    "title": "The Measure of Treating Others Well",
    "ref": "Luke 6:31",
    "query": "Luke 6:31",
    "verse": "As you would like people to do to you, do exactly so to them.",
    "thought": "The Golden Rule is simple enough for a child to grasp, yet deep enough to practice for a lifetime. Whenever an interaction feels stuck, swapping places usually clears the fog.",
    "q": "Would what I'm about to say or do today feel good if the roles were reversed?",
    "act": "Initiate one interaction today in the exact way you would most love to be treated yourself."
  },
  {
    "unit": 11,
    "title": "Content to Tend Behind the Scenes",
    "ref": "1 Corinthians 3:7",
    "query": "1 Corinthians 3:7",
    "verse": "So then neither he who plants is anything, nor he who waters, but God who gives the growth.",
    "thought": "Whether you're sowing out front or quietly watering behind the scenes, God is the one who brings real life and fruit. There's no need to feel discouraged over who gets the spotlight.",
    "q": "Right now, does my role feel more like planting, watering, or quietly keeping watch?",
    "act": "Do your part steadily today without rushing to win everyone's attention."
  },
  {
    "unit": 11,
    "title": "True Devotion",
    "ref": "James 1:27",
    "query": "James 1:27",
    "verse": "Pure religion and undefiled before our God and Father is this: to visit the fatherless and widows in their affliction, and to keep oneself unstained by the world.",
    "thought": "Inner integrity and outward mercy were never meant to be split apart. Genuine faith always loops back to a simple question: are you truly loving people who hurt?",
    "q": "How can I connect my daily devotional life more naturally with real care for the world around me?",
    "act": "Read up on one real need in your city and take one concrete step to help."
  },
  {
    "unit": 11,
    "title": "Service Without Perfectionism",
    "ref": "Mark 14:8",
    "query": "Mark 14:8",
    "verse": "She has done what she could.",
    "thought": "You don't need to rescue the entire world—just sincerely do what you can. The Lord treasures a wholehearted effort.",
    "q": "Have I ever felt that what I could offer was too small, so I ended up doing nothing at all?",
    "act": "Use just five minutes or one small resource you already have today to do something genuinely helpful."
  },
  {
    "unit": 11,
    "title": "Honest Weights and Measures",
    "ref": "Deuteronomy 25:15",
    "query": "Deuteronomy 25:15",
    "verse": "You shall have a perfect and just weight. You shall have a perfect and just measure.",
    "thought": "We can't hand ourselves generous grace while putting everyone else under a magnifying glass. An honest standard begins with examining ourselves first.",
    "q": "Am I harder on someone else for a small mistake than I am on myself for the exact same one?",
    "act": "In one judgment call today, hold yourself and the other person to the same fair, gracious measure."
  },
  {
    "unit": 11,
    "title": "Turning Service Back into Joy",
    "ref": "Psalm 100:2",
    "query": "Psalm 100:2",
    "verse": "Serve Yahweh with gladness. Come before his presence with singing!",
    "thought": "If an act of service has left you brimming with resentment and exhaustion, pause and check whether you've drifted from your first love—or stepped past your healthy limits.",
    "q": "Which of my current commitments still carry sincere joy, and which need a gentler rhythm?",
    "act": "Review your commitments for the week and, where needed, honestly state your healthy limit."
  },
  {
    "unit": 12,
    "title": "Called to Be Salt and Light",
    "ref": "Matthew 5:13",
    "query": "Matthew 5:13",
    "verse": "You are the salt of the earth, but if the salt has lost its flavor, with what will it be salted?",
    "thought": "You don't need to dump a whole bag of salt into the pot—a small pinch dissolving quietly brings out the flavor of the entire meal. Carry your authentic warmth into everyday life.",
    "q": "In my workplace or school, what warm, unforced 'flavor' do I want to bring?",
    "act": "Bring sincerity and kindness to one conversation today so it feels noticeably warmer."
  },
  {
    "unit": 12,
    "title": "Setting the Lamp on a Stand",
    "ref": "Matthew 5:15",
    "query": "Matthew 5:15",
    "verse": "Neither do you light a lamp and put it under a measuring basket, but on a stand; and it shines to all who are in the house.",
    "thought": "Don't shyly hide away the warmth, creativity, and stories God has given you. A little honest sharing might be just enough light for someone facing an unseen corner.",
    "q": "Which life experience that once helped me is now ready to be shared with someone still finding their way?",
    "act": "Send a sincere word of encouragement or story to brighten a friend who seems low today."
  },
  {
    "unit": 12,
    "title": "Shining Like Bright Lights",
    "ref": "Philippians 2:15",
    "query": "Philippians 2:15",
    "verse": "So that you may become blameless and sincere, children of God without defect in the midst of a crooked and perverse generation, among whom you shine as lights in the world.",
    "thought": "The louder and more cynical the surroundings grow, the more clearly steady honesty and gentleness stand out—like starlight in a dark sky.",
    "q": "When the atmosphere around me is thick with anxiety and complaining, how can I guard my quiet light?",
    "act": "Intentionally be the first person in a group today to speak a word of calm perspective or warm encouragement."
  },
  {
    "unit": 12,
    "title": "A Testimony for the Next Generation",
    "ref": "Psalm 78:4",
    "query": "Psalm 78:4",
    "verse": "We will not hide them from their children, telling to the generation to come the praises of Yahweh, his strength, and his wondrous deeds that he has done.",
    "thought": "The most precious inheritance isn't a number in a bank account—it's the story of walking through highs and lows and still choosing to trust and love.",
    "q": "If I could pass only three hard-won life lessons on to those younger than me, which three would they be?",
    "act": "Write down the short story behind one of those lessons in your devotional journal—or send it to someone younger."
  },
  {
    "unit": 12,
    "title": "Living as Children of Light",
    "ref": "Ephesians 5:8",
    "query": "Ephesians 5:8",
    "verse": "For you were once darkness, but are now light in the Lord. Walk as children of light.",
    "thought": "Light shines into our lives not so we can show off how bright we are, but so others can see the path clearly and breathe a sigh of relief.",
    "q": "Which corner of my life right now could use a little more clarity and openness?",
    "act": "Clear up one lingering misunderstanding or one cluttered corner to welcome a breath of freshness back in."
  },
  {
    "unit": 12,
    "title": "The True Light Already Shines",
    "ref": "John 1:5",
    "query": "John 1:5",
    "verse": "The light shines in the darkness, and the darkness hasn't overcome it.",
    "thought": "Even when the response around you feels chilly and change feels painfully slow, remember: no darkness can ever put out even the tiniest flame.",
    "q": "In a setting that feels indifferent or discouraging, am I willing to keep holding onto that small steady light?",
    "act": "Keep doing one small thing you know is good and right today, without rushing to see applause."
  },
  {
    "unit": 12,
    "title": "Planting Seeds of Kindness",
    "ref": "Proverbs 11:25",
    "query": "Proverbs 11:25",
    "verse": "A generous soul will be enriched, and whoever waters others will be watered themselves.",
    "thought": "One of the wonderful surprises of life is this: the moment you set out to refresh someone else, dry patches in your own heart often receive water too.",
    "q": "Who around me right now especially needs the refreshment of encouragement, good counsel, or quiet company?",
    "act": "Reach out today with a warm check-in or a genuinely helpful hand."
  },
  {
    "unit": 12,
    "title": "Bearing Good Fruit for a Lifetime",
    "ref": "Galatians 5:22–23",
    "query": "Galatians 5:22-23",
    "verse": "But the fruit of the Spirit is love, joy, peace, patience, kindness, goodness, faithfulness, gentleness, and self-control.",
    "thought": "Fruit isn't taped onto a branch—it grows slowly and naturally from roots sunk deep beside living water. Which fruit do you want to nurture first this year?",
    "q": "Of these nine fruits, which one clearly needs the most patient watering in my life right now?",
    "act": "Pick one of those qualities and write down one small, tangible way to practice it tomorrow."
  },
  {
    "unit": 12,
    "title": "Guarding the Good Entrusted to You",
    "ref": "2 Timothy 1:14",
    "query": "2 Timothy 1:14",
    "verse": "That good thing which was committed to you, guard through the Holy Spirit who dwells in us.",
    "thought": "The world shifts in an instant, yet the enduring truths—love, integrity, justice, and hope—are worth guarding steadily and passing faithfully along.",
    "q": "Over this past year, which good value has grown deeper roots in my heart?",
    "act": "Reread your favorite life motto or Scripture verse and quietly reaffirm why it matters to you."
  },
  {
    "unit": 12,
    "title": "Do Not Be Afraid to Shine",
    "ref": "Isaiah 60:1",
    "query": "Isaiah 60:1",
    "verse": "Arise, shine! For your light has come, and Yahweh's glory has risen on you.",
    "thought": "Shining isn't about burning yourself out by sheer effort—it's simply reflecting light that shines down from above. Stand up at ease, and let your gentle light glow at your own pace.",
    "q": "Has fear of not being good enough kept me from taking a step to share what's in my heart?",
    "act": "Courageously finish and share one thoughtful project or note you've been hesitating to put out there."
  },
  {
    "unit": 12,
    "title": "Still Bearing Fruit in Old Age",
    "ref": "Psalm 92:14",
    "query": "Psalm 92:14",
    "verse": "They will still bear fruit in old age; they will stay full of sap and green.",
    "thought": "A life's influence doesn't retire when a career ends. Every age carries its own season of wisdom and warmth to keep bearing fruit.",
    "q": "Imagining myself ten or twenty years from now, what do I hope my heart is still passionate about?",
    "act": "Express your genuine respect to an elder who lives with grace and a lasting love for learning."
  },
  {
    "unit": 12,
    "title": "Carrying Footsteps of Peace",
    "ref": "Romans 10:15",
    "query": "Romans 10:15",
    "verse": "How beautiful are the feet of those who preach the Good News of peace, who bring glad tidings of good things!",
    "thought": "Whenever you walk into a space carrying good news, kindness, and comfort, the footprints you leave behind are especially beautiful.",
    "q": "Lately, have I been passing along mostly anxious news or reassuring encouragement to the people around me?",
    "act": "Intentionally share one warm, encouraging true story with someone near you today."
  },
  {
    "unit": 12,
    "title": "Passing Good Stories Forward",
    "ref": "2 Timothy 2:2",
    "query": "2 Timothy 2:2",
    "verse": "The things which you have heard from me among many witnesses, entrust these to faithful people who will be able to teach others also.",
    "thought": "The finest home for wisdom isn't a locked drawer—it's the hands of the next earnest runner, passed on like a relay baton.",
    "q": "Is there a younger friend or newcomer I could walk alongside by sharing what I've learned?",
    "act": "Accept or initiate one simple conversation to share experience—including the detours you learned from."
  },
  {
    "unit": 12,
    "title": "Fighting the Good Fight",
    "ref": "2 Timothy 4:7",
    "query": "2 Timothy 4:7",
    "verse": "I have fought the good fight. I have finished the course. I have kept the faith.",
    "thought": "When Paul looked back on his life, he didn't measure it by how much he earned, but by finishing his race and keeping what he believed. Integrity itself is victory.",
    "q": "If I look back on this year someday, what is the one thing I most hope to have no regrets about?",
    "act": "Take ten minutes to reflect on your most important commitment this year and take one small step to honor it today."
  },
  {
    "unit": 12,
    "title": "Sharing the Light Together",
    "ref": "1 John 1:7",
    "query": "1 John 1:7",
    "verse": "But if we walk in the light as he is in the light, we have fellowship with one another.",
    "thought": "One of the loveliest gifts of walking in the light is that we no longer have to hide alone—we get to meet others who are just as honest and hold one another up.",
    "q": "Which relationship in my life lets me truly be myself and walk openly in the light?",
    "act": "Thank that friend with whom you can be fully honest, and cherish that rare fellowship."
  },
  {
    "unit": 12,
    "title": "Shaping Others Through Gentleness",
    "ref": "Colossians 4:6",
    "query": "Colossians 4:6",
    "verse": "Let your speech always be with grace, seasoned with salt, that you may know how you ought to answer each one.",
    "thought": "Everyone needs a slightly different touch. Like a thoughtful chef knowing just the right pinch of salt, speaking with grace and wisdom helps words actually reach the heart.",
    "q": "In an important conversation ahead, how can I balance honesty with genuine warmth?",
    "act": "Before offering advice today, try starting with: 'I genuinely want the best for you, so may I share one thought?'"
  },
  {
    "unit": 12,
    "title": "Becoming an Encourager",
    "ref": "Acts 11:23",
    "query": "Acts 11:23",
    "verse": "When he arrived and saw the grace of God, he was glad, and encouraged them all to remain true to the Lord with steadfast hearts.",
    "thought": "Barnabas's very nickname meant 'son of encouragement.' The world has plenty of critics, yet it is forever short of people like him who spot grace and cheer others on.",
    "q": "Who around me right now could really use a 'Barnabas' to lift their spirits?",
    "act": "Send someone a specific, sincere word praising what they do well—with no 'but' attached."
  },
  {
    "unit": 12,
    "title": "Walking Forward in Hope",
    "ref": "Romans 15:13",
    "query": "Romans 15:13",
    "verse": "Now may the God of hope fill you with all joy and peace in believing, that you may abound in hope in the power of the Holy Spirit.",
    "thought": "What a breathtaking prayer of blessing. Through every rise and fall, may you not only catch occasional glimpses of light—may hope become the steady background color of your days.",
    "q": "Who do I most want to send this blessing to right now—and remember to offer it to yourself too?",
    "act": "Forward this exact verse unchanged to a friend currently walking through a tough stretch."
  },
  {
    "unit": 12,
    "title": "A Blessing to the World",
    "ref": "Genesis 12:2",
    "query": "Genesis 12:2",
    "verse": "I will bless you and make your name great. You will be a blessing.",
    "thought": "Blessing is never meant to stay clutched tightly inside our own pockets—it is meant to flow onward like a living stream toward dry places elsewhere.",
    "q": "What is the biggest blessing I've received this year, and how would I like to keep it flowing?",
    "act": "Pass along a helpful resource, a handy tool, or today's devotional to someone who could use it."
  },
  {
    "unit": 12,
    "title": "A Path Like the Morning Dawn",
    "ref": "Proverbs 4:18",
    "query": "Proverbs 4:18",
    "verse": "But the path of the righteous is like the dawning light that shines more and more until the perfect day.",
    "thought": "Growth doesn't happen in one dramatic leap. It is like dawn breaking—only the faintest glow at first, yet as you keep walking, the view grows clearer step by step.",
    "q": "Looking back to when I first began reading Journey in Light, what do I understand better about myself now?",
    "act": "Write down one small area of life where you feel noticeably clearer and brighter than three months ago."
  },
  {
    "unit": 12,
    "title": "Don't Let the Fire Go Out",
    "ref": "2 Timothy 1:6",
    "query": "2 Timothy 1:6",
    "verse": "For this cause, I remind you that you should stir up the gift of God which is in you through the laying on of my hands.",
    "thought": "A campfire left sitting naturally gathers ash, yet gently brush the ash aside and blow once—the warm embers underneath glow right back to life.",
    "q": "What small dream that once made my eyes light up has gathered a bit of dust lately?",
    "act": "Set aside a little time to place one fresh twig on that nearly forgotten spark of passion."
  },
  {
    "unit": 12,
    "title": "Living a Consistent Witness",
    "ref": "Titus 2:7",
    "query": "Titus 2:7",
    "verse": "In all things show yourself to be an example of good works, with integrity and dignity in your teaching.",
    "thought": "What truly persuades people is never a polished presentation—it's whether your words and your daily life match up. Consistency builds quiet depth, one day at a time.",
    "q": "Is there a conviction I often talk about that deserves to be woven more practically into my daily schedule?",
    "act": "Choose one small promise today and follow through on it completely."
  },
  {
    "unit": 12,
    "title": "Courage to Keep Loving",
    "ref": "1 Peter 1:22",
    "query": "1 Peter 1:22",
    "verse": "Now that you have purified your souls by obeying the truth toward sincere brotherly affection, love one another earnestly from the heart.",
    "thought": "After being hurt, our instinct is to raise high walls. Yet true courage learns healthy boundaries—and still chooses to love sincerely.",
    "q": "Right now, am I ready to open a window or door just a little wider within healthy boundaries?",
    "act": "With someone you trust, share a bit more of how you're genuinely doing and how much you care."
  },
  {
    "unit": 12,
    "title": "Faithful in Our Own Generation",
    "ref": "Acts 13:36",
    "query": "Acts 13:36",
    "verse": "For David, after he had served God's purpose in his own generation, fell asleep.",
    "thought": "We aren't asked to carry all of human history—only to faithfully and honestly live out the days entrusted to us in our own generation.",
    "q": "Within my own moment in time and my small corner of the world, what kindness do I most want to leave behind?",
    "act": "Write one simple promise in today's journal to carry forward to tomorrow's self."
  },
  {
    "unit": 12,
    "title": "Meeting Misunderstanding with Grace",
    "ref": "1 Peter 2:12",
    "query": "1 Peter 2:12",
    "verse": "Live with good behavior among the nations, so that in the very thing they speak against you as evildoers, they may see your good works and glorify God in the day of visitation.",
    "thought": "A long season of steady, upright living is often the strongest answer of all. Walk the right road calmly and consistently—time will speak for you.",
    "q": "When facing a passing misunderstanding, can I leave a little extra room for patience and steadiness?",
    "act": "Answer all the noise today with steady work and respectful grace toward everyone you meet."
  },
  {
    "unit": 12,
    "title": "Seeing the Harvest Right Nearby",
    "ref": "John 4:35",
    "query": "John 4:35",
    "verse": "Look, I tell you, lift up your eyes and look at the fields, for they are already ripe for harvest.",
    "thought": "Sometimes we assume meaning waits somewhere far away—when in truth, simply lifting our eyes reveals plenty of people right beside us longing for a listening ear and steady company.",
    "q": "Right now, what is the 'field' closest to me—my home, my workplace, or a certain circle of friends?",
    "act": "Intentionally check in on someone very close to you whom you've quietly overlooked in the daily rush."
  },
  {
    "unit": 12,
    "title": "Walking Steadily in Peace",
    "ref": "Psalm 119:165",
    "query": "Psalm 119:165",
    "verse": "Those who love your law have great peace. Nothing causes them to stumble.",
    "thought": "People who truly love truth aren't easily tripped up by every passing gust of wind. May God's word always give steady grip beneath your feet.",
    "q": "Looking back over this yearlong journey, which verses became my strongest anchors?",
    "act": "Gather your three most treasured verses from this year and tuck them into a book or save them in your phone notes."
  },
  {
    "unit": 12,
    "title": "Walking Toward the Light Together",
    "ref": "Isaiah 2:5",
    "query": "Isaiah 2:5",
    "verse": "House of Jacob, come, and let us walk in the light of Yahweh.",
    "thought": "A journey in light is never meant to be walked in lonely silence—it is a company of people accepting and encouraging one another as they walk together toward the brightness.",
    "q": "In the coming year or season, who would I love to invite along on this devotional journey?",
    "act": "Share Journey in Light with a friend and invite them to read today's passage alongside you."
  },
  {
    "unit": 12,
    "title": "May the Lord Bless and Keep You",
    "ref": "Numbers 6:24–26",
    "query": "Numbers 6:24-26",
    "verse": "Yahweh bless you, and keep you. Yahweh make his face to shine on you, and be gracious to you. Yahweh lift up his face toward you, and give you peace.",
    "thought": "This is the oldest and warmest blessing in Scripture. Whether this past year brought sunlit skies or pouring rain, may you rest bathed in this smile and peace.",
    "q": "As I read 'make his face to shine on you and give you peace,' how does my heart feel right now?",
    "act": "Copy down this priestly blessing of Aaron and give it both to yourself and to someone you cherish most."
  },
  {
    "unit": 12,
    "title": "A New Beginning and Everlasting Light",
    "ref": "Isaiah 60:19",
    "query": "Isaiah 60:19",
    "verse": "The sun will be no more your light by day, nor will the brightness of the moon give light to you, but Yahweh will be to you an everlasting light, and your God will be your glory.",
    "thought": "The final stop of 365 daily devotionals is also the gentle starting line of the next cycle. May he be your steady, unfailing light for all the days to come.",
    "q": "Carrying the insights and grace gathered this year, with what spirit am I ready to step into the next cycle?",
    "act": "Look back over the whole year, export your `.txt` backup, and begin again in quiet prayer."
  }
];
