// మన భాష — course extension: grammar, real-life and professional Telugu, plus more everyday words.
// ⚠️ ALL TEXT BELOW MUST BE REVIEWED BY A FLUENT TELUGU SPEAKER BEFORE LAUNCH (Rule 1).
"use strict";
(() => {
  const W = id => TE.worlds.find(w => w.id === id);
  const S = (id, title, items) => ({ id, title, type: "sentences", items });
  const WD = (id, title, items) => ({ id, title, type: "words", items });
  const P = (t, en, pic) => ({ t, en, pic });
  const Q = (t, en, note) => (note ? { t, en, note } : { t, en });

  // ---------- more everyday words ----------
  W("padalu").lessons.push(
    WD("p8", "బట్టలు · Clothes", [P("చొక్కా", "Shirt", "👕"), P("ప్యాంటు", "Pants", "👖"), P("చీర", "Saree", "🥻"), P("గౌను", "Frock", "👗"), P("టోపీ", "Cap", "🧢"), P("చెప్పులు", "Slippers", "🩴"), P("బూట్లు", "Shoes", "👞"), P("కళ్ళద్దాలు", "Spectacles", "👓")]),
    WD("p9", "పండ్లు, కూరగాయలు · Fruits & vegetables", [P("ఆపిల్", "Apple", "🍎"), P("ద్రాక్ష", "Grapes", "🍇"), P("నారింజ", "Orange", "🍊"), P("జామపండు", "Guava", "🍐"), P("బంగాళదుంప", "Potato", "🥔"), P("ఉల్లిపాయ", "Onion", "🧅"), P("క్యారెట్", "Carrot", "🥕"), P("వంకాయ", "Brinjal", "🍆")]),
    WD("p10", "ఇల్లు · House", [P("తలుపు", "Door", "🚪"), P("కిటికీ", "Window", "🪟"), P("మంచం", "Bed", "🛏️"), P("కుర్చీ", "Chair", "🪑"), P("బల్ల", "Table", "🍽️"), P("వంటగది", "Kitchen", "🍳"), P("స్నానాల గది", "Bathroom", "🚿")]),
    WD("p11", "వారం రోజులు · Days of the week", [P("ఆదివారం", "Sunday", "☀️"), P("సోమవారం", "Monday", "🌙"), P("మంగళవారం", "Tuesday", "🔥"), P("బుధవారం", "Wednesday", "💧"), P("గురువారం", "Thursday", "📚"), P("శుక్రవారం", "Friday", "🌟"), P("శనివారం", "Saturday", "🪐")]),
    WD("p12", "చేసే పనులు · Action words", [P("తిను", "Eat", "🍽️"), P("తాగు", "Drink", "🥤"), P("రా", "Come", "👋"), P("వెళ్ళు", "Go", "🚶"), P("చూడు", "Look", "👀"), P("విను", "Listen", "👂"), P("చదువు", "Read", "📖"), P("రాయి", "Write", "✏️"), P("ఆడు", "Play", "⚽"), P("కూర్చో", "Sit", "🪑"), P("నిలబడు", "Stand", "🧍")]),
    WD("p13", "వ్యతిరేకాలు · Opposites", [P("పెద్ద – చిన్న", "Big – Small", "🐘"), P("పొడవు – పొట్టి", "Long – Short", "📏"), P("వేడి – చల్లని", "Hot – Cold", "🌡️"), P("కొత్త – పాత", "New – Old", "🆕"), P("మంచి – చెడు", "Good – Bad", "👍"), P("ఎక్కువ – తక్కువ", "More – Less", "⚖️")]),
    WD("p14", "ప్రకృతి · Nature", [P("ఆకాశం", "Sky", "🌌"), P("చంద్రుడు", "Moon", "🌙"), P("నక్షత్రం", "Star", "⭐"), P("మేఘం", "Cloud", "☁️"), P("వర్షం", "Rain", "🌧️"), P("గాలి", "Wind", "💨"), P("నది", "River", "🏞️"), P("కొండ", "Hill", "⛰️"), P("సముద్రం", "Sea", "🌊"), P("చెట్టు", "Tree", "🌳")]),
  );

  // ---------- more conversations ----------
  W("matalu").lessons.push(
    S("m4", "పరిచయం · Introductions", [Q("నా పేరు అనన్య.", "My name is Ananya."), Q("మీ పేరు ఏమిటి?", "What is your name? (respectful)"), Q("నాకు ఎనిమిది సంవత్సరాలు.", "I am eight years old."), Q("నేను అమెరికాలో ఉంటాను.", "I live in America."), Q("నాకు తెలుగు కొంచెం వచ్చు.", "I know a little Telugu.")]),
    S("m5", "భోజనం వేళ · At the table", [Q("అన్నం తిందాం.", "Let's eat."), Q("ఇంకొంచెం అన్నం కావాలి.", "I want a little more rice."), Q("నాకు చాలు.", "That is enough for me."), Q("కూర చాలా బాగుంది.", "The curry is very good."), Q("నీళ్ళు ఇవ్వండి.", "Please give me water."), Q("కడుపు నిండింది.", "My stomach is full.")]),
    S("m6", "ఫోన్‌లో · On the phone", [Q("హలో, నేను అనన్యను మాట్లాడుతున్నాను.", "Hello, this is Ananya speaking."), Q("అమ్మమ్మ ఉన్నారా?", "Is Ammamma there? (respectful)"), Q("నేను బాగున్నాను, మీరు ఎలా ఉన్నారు?", "I am fine, how are you? (respectful)"), Q("మిమ్మల్ని చూడాలని ఉంది.", "I want to see you."), Q("మళ్ళీ మాట్లాడదాం. ఉంటాను.", "Let's talk again. Bye (I'll hang up).")]),
    S("m7", "శుభాకాంక్షలు · Wishes", [Q("మీకు ఉగాది శుభాకాంక్షలు.", "Happy Ugadi to you."), Q("మీకు సంక్రాంతి శుభాకాంక్షలు.", "Happy Sankranti to you."), Q("దీపావళి శుభాకాంక్షలు.", "Happy Deepavali."), Q("పుట్టినరోజు శుభాకాంక్షలు.", "Happy birthday."), Q("మీకు మంచి జరగాలి.", "May good things happen to you.")]),
  );

  // ---------- new worlds ----------
  const vakyalu = {
    id: "vakyalu", te: "వాక్యాల లోకం", en: "Sentences & grammar", icon: "🧩", color: "#e67e22",
    intro: "Now we build real sentences! Learn who is doing what — in the present, past and future.",
    lessons: [
      WD("g1", "నేను, నువ్వు… · Pronouns", [P("నేను", "I", "🙋"), P("నువ్వు", "You (friend / child)", "👉"), P("మీరు", "You (respectful / many)", "🙏"), P("అతను", "He", "👦"), P("ఆమె", "She", "👧"), P("మేము", "We (not including you)", "👨‍👩‍👧"), P("మనం", "We (including you)", "🤝"), P("వారు", "They", "👥")]),
      S("g2", "నేను… · I do", [Q("నేను అన్నం తింటాను.", "I eat rice.", "నేను → verb ends in -ను (-tāను)"), Q("నేను నీళ్ళు తాగుతాను.", "I drink water."), Q("నేను బడికి వెళ్తాను.", "I go to school."), Q("నేను తెలుగు చదువుతాను.", "I read Telugu."), Q("నేను ఆడుకుంటాను.", "I play.")]),
      S("g3", "నువ్వు… · You do", [Q("నువ్వు అన్నం తింటావు.", "You eat rice.", "నువ్వు → verb ends in -వు"), Q("నువ్వు నీళ్ళు తాగుతావు.", "You drink water."), Q("నువ్వు బడికి వెళ్తావు.", "You go to school."), Q("నువ్వు తెలుగు చదువుతావు.", "You read Telugu.")]),
      S("g4", "అతను, ఆమె, వారు · He, she, they", [Q("అతను అన్నం తింటాడు.", "He eats rice.", "అతను → -డు"), Q("ఆమె అన్నం తింటుంది.", "She eats rice.", "ఆమె → -ది"), Q("అతను బడికి వెళ్తాడు.", "He goes to school."), Q("ఆమె బడికి వెళ్తుంది.", "She goes to school."), Q("వారు ఆడుకుంటారు.", "They play.", "వారు → -రు")]),
      S("g5", "ప్రశ్నలు · Questions", [Q("ఇది ఏమిటి?", "What is this?"), Q("ఆమె ఎవరు?", "Who is she?"), Q("నువ్వు ఎక్కడ ఉన్నావు?", "Where are you?"), Q("నువ్వు ఎప్పుడు వస్తావు?", "When will you come?"), Q("ఇది ఎందుకు?", "Why is this?"), Q("ఇది ఎలా ఉంది?", "How is this?"), Q("ఇది ఎంత?", "How much is this?")]),
      S("g6", "ఉంది, లేదు · Is / is not", [Q("ఇక్కడ పుస్తకం ఉంది.", "There is a book here."), Q("ఇక్కడ పుస్తకం లేదు.", "There is no book here."), Q("నాకు అన్నయ్య ఉన్నాడు.", "I have an elder brother."), Q("నాకు చెల్లి ఉంది.", "I have a younger sister."), Q("నాకు తమ్ముడు లేడు.", "I do not have a younger brother.")]),
      S("g7", "ఎక్కడ? · Where is it?", [Q("పుస్తకం బల్ల మీద ఉంది.", "The book is on the table.", "మీద = on"), Q("పిల్లి కుర్చీ కింద ఉంది.", "The cat is under the chair.", "కింద = under"), Q("అమ్మ వంటగదిలో ఉంది.", "Amma is in the kitchen.", "-లో = in"), Q("బంతి తలుపు దగ్గర ఉంది.", "The ball is near the door.", "దగ్గర = near"), Q("కుక్క ఇంటి ముందు ఉంది.", "The dog is in front of the house.", "ముందు = in front")]),
      S("g8", "నిన్న · Yesterday (past)", [Q("నేను నిన్న బడికి వెళ్ళాను.", "I went to school yesterday.", "past → -ాను"), Q("నేను ఉదయం అన్నం తిన్నాను.", "I ate rice in the morning."), Q("నువ్వు ఏం చేశావు?", "What did you do?"), Q("అమ్మ కథ చెప్పింది.", "Amma told a story."), Q("మేము పార్కుకు వెళ్ళాము.", "We went to the park.")]),
      S("g9", "రేపు · Tomorrow (future)", [Q("నేను రేపు తాతయ్య ఇంటికి వెళ్తాను.", "I will go to Tatayya's house tomorrow."), Q("మనం రేపు సినిమాకి వెళ్దాం.", "Let's go to a movie tomorrow."), Q("నాన్న రేపు వస్తారు.", "Nanna will come tomorrow. (respectful)"), Q("రేపు వర్షం పడుతుంది.", "It will rain tomorrow.")]),
      S("g10", "మర్యాదగా · Polite Telugu", [Q("దయచేసి కూర్చోండి.", "Please sit down."), Q("ధన్యవాదాలు.", "Thank you."), Q("క్షమించండి.", "Sorry / excuse me."), Q("కొంచెం నెమ్మదిగా చెప్పండి.", "Please speak a little slowly."), Q("మళ్ళీ చెప్పండి.", "Please say it again.")]),
    ],
  };

  const jeevitam = {
    id: "jeevitam", te: "నిజ జీవితం", en: "Real-life Telugu", icon: "📞", color: "#0ea5a4",
    intro: "Telugu you can use with family and in India: shopping, travel, doctor, restaurant, festivals.",
    lessons: [
      S("j1", "షాపింగ్ · Shopping", [Q("ఇది ఎంత?", "How much is this?"), Q("ఇది చాలా ఖరీదు.", "This is very expensive."), Q("కొంచెం తగ్గించండి.", "Please reduce the price a little."), Q("ఇది నాకు కావాలి.", "I want this."), Q("రెండు కిలోలు ఇవ్వండి.", "Please give two kilos.")]),
      S("j2", "ప్రయాణం · Travel", [Q("ఈ బస్సు ఎక్కడికి వెళ్తుంది?", "Where does this bus go?"), Q("విమానాశ్రయం ఎక్కడ ఉంది?", "Where is the airport?"), Q("టికెట్ ఎంత?", "How much is the ticket?"), Q("నేను దారి తప్పాను.", "I have lost my way."), Q("నేరుగా వెళ్ళండి.", "Go straight."), Q("కుడివైపు తిరగండి.", "Turn right."), Q("ఎడమవైపు తిరగండి.", "Turn left.")]),
      S("j3", "ఆరోగ్యం · Health", [Q("నాకు జ్వరం వచ్చింది.", "I have a fever."), Q("నాకు తల నొప్పిగా ఉంది.", "I have a headache."), Q("నాకు కడుపు నొప్పిగా ఉంది.", "I have a stomach ache."), Q("డాక్టర్ దగ్గరకు వెళ్దాం.", "Let's go to the doctor."), Q("త్వరగా కోలుకోండి.", "Get well soon.")]),
      S("j4", "రెస్టారెంట్ · Restaurant", [Q("ఒక టేబుల్ కావాలి.", "We need a table."), Q("మెనూ ఇవ్వండి.", "Please give the menu."), Q("నాకు కారం తక్కువ కావాలి.", "I want less spice."), Q("చాలా రుచిగా ఉంది.", "It is very tasty."), Q("బిల్లు ఇవ్వండి.", "Please give the bill.")]),
      S("j5", "పండుగ రోజు · Festival day", [Q("ఈ రోజు ఉగాది పండుగ.", "Today is the Ugadi festival."), Q("ఉగాది పచ్చడి చాలా రుచిగా ఉంది.", "The Ugadi pachadi is very tasty."), Q("సంక్రాంతికి గాలిపటాలు ఎగరేస్తాం.", "We fly kites for Sankranti."), Q("దీపావళికి దీపాలు వెలిగిస్తాం.", "We light lamps for Deepavali."), Q("ముగ్గు వేద్దాం.", "Let's draw a rangoli.")]),
      S("j6", "బంధువులతో · With relatives", [Q("పెద్దవాళ్ళకు నమస్కారం చేయి.", "Greet the elders."), Q("మీ ఆశీర్వాదం కావాలి.", "I need your blessings."), Q("మీరు ఎప్పుడు వస్తారు?", "When will you come? (respectful)"), Q("మా ఇంటికి రండి.", "Please come to our house."), Q("తప్పకుండా వస్తాను.", "I will definitely come.")]),
    ],
  };

  const vruttiparam = {
    id: "vruttiparam", te: "ధారాళంగా", en: "Fluent & professional", icon: "🎓", color: "#7c3aed",
    intro: "Formal and professional Telugu — for the office, formal phone calls, longer stories and messages.",
    lessons: [
      S("f1", "ఆఫీసులో · At work", [Q("శుభోదయం, అందరికీ నమస్కారం.", "Good morning, greetings to everyone."), Q("నన్ను పరిచయం చేసుకుంటాను.", "Let me introduce myself."), Q("నేను ఇంజనీర్‌గా పని చేస్తున్నాను.", "I work as an engineer."), Q("ఈ పని రేపటికల్లా పూర్తి చేస్తాను.", "I will finish this work by tomorrow."), Q("మీ సహాయానికి కృతజ్ఞతలు.", "Thank you for your help.")]),
      S("f2", "మర్యాదపూర్వకంగా · Formal phone & meetings", [Q("క్షమించండి, ఒక్క నిమిషం.", "Excuse me, just a minute."), Q("దయచేసి మళ్ళీ చెప్పగలరా?", "Could you please say that again?"), Q("మీ సమయానికి ధన్యవాదాలు.", "Thank you for your time."), Q("మిమ్మల్ని కలవడం ఆనందంగా ఉంది.", "It is a pleasure to meet you."), Q("ఈ విషయం గురించి మాట్లాడాలి.", "We need to talk about this matter.")]),
      S("f3", "అభిప్రాయం · Giving opinions", [Q("నా అభిప్రాయం ప్రకారం ఇది మంచిది.", "In my opinion this is good."), Q("నేను ఏకీభవిస్తున్నాను.", "I agree."), Q("నేను ఏకీభవించను.", "I disagree."), Q("ఇది చాలా ముఖ్యమైన విషయం.", "This is a very important matter."), Q("నేను ఒక సలహా ఇస్తాను.", "I will give a suggestion.")]),
      { id: "f4", title: "కాకి దాహం · The thirsty crow", type: "story", items: [
        Q("ఒక కాకికి చాలా దాహం వేసింది.", "A crow was very thirsty."), Q("అది నీళ్ళ కోసం వెతికింది.", "It searched for water."), Q("ఒక కుండలో కొంచెం నీళ్ళు కనిపించాయి.", "It saw a little water in a pot."),
        Q("కాకి ముక్కు నీళ్ళకు అందలేదు.", "The crow's beak could not reach the water."), Q("కాకి రాళ్ళను ఒక్కొక్కటిగా కుండలో వేసింది.", "The crow dropped pebbles into the pot one by one."),
        Q("నీళ్ళు పైకి వచ్చాయి.", "The water rose up."), Q("కాకి నీళ్ళు తాగి సంతోషించింది.", "The crow drank the water and was happy."), Q("ఆలోచిస్తే పరిష్కారం దొరుకుతుంది.", "If you think, you will find a solution.")] },
      { id: "f5", title: "ఉత్తరం · Writing a message", type: "story", items: [
        Q("ప్రియమైన అమ్మమ్మకు,", "Dear Ammamma,"), Q("నమస్కారం. నేను ఇక్కడ బాగున్నాను.", "Greetings. I am fine here."), Q("మీరు ఎలా ఉన్నారు?", "How are you?"),
        Q("వచ్చే వేసవిలో మిమ్మల్ని చూడడానికి వస్తాను.", "Next summer I will come to see you."), Q("మీ ప్రియమైన మనవరాలు.", "Your loving granddaughter.")] },
    ],
  };

  const at = TE.worlds.findIndex(w => w.id === "chaduvu");
  TE.worlds.splice(at, 0, vakyalu, jeevitam);
  TE.worlds.push(vruttiparam);

  // proverbs join the songs & poems world
  W("patalu").lessons.push(S("s5", "సామెతలు · Proverbs", [Q("ఆరోగ్యమే మహాభాగ్యం.", "Health is the greatest wealth."), Q("కష్టే ఫలి.", "Hard work bears fruit."), Q("అతి సర్వత్ర వర్జయేత్.", "Avoid excess in everything.")]));

  // warning phrases (the same teacher voice, firmer)
  PHRASES.warn = ["కాదు! ఇది తప్పు.", "నో! ఇది కాదు. జాగ్రత్తగా విను.", "తప్పు! మళ్ళీ చూడు."];
})();
