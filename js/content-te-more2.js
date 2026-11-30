// మన భాష — course extension #2: much more vocabulary, conversations, grammar and stories.
// ⚠️ ALL TEXT MUST BE REVIEWED BY A FLUENT TELUGU SPEAKER BEFORE LAUNCH (Rule 1).
"use strict";
(() => {
  const W = id => TE.worlds.find(w => w.id === id);
  const S = (id, title, items) => ({ id, title, type: "sentences", items });
  const WD = (id, title, items) => ({ id, title, type: "words", items });
  const P = (t, en, pic) => ({ t, en, pic });
  const Q = (t, en, note) => (note ? { t, en, note } : { t, en });

  W("padalu").lessons.push(
    WD("p15", "జంతువులు 2 · More animals", [P("కుందేలు", "Rabbit", "🐇"), P("ఎలుగుబంటి", "Bear", "🐻"), P("నక్క", "Fox", "🦊"), P("పాము", "Snake", "🐍"), P("గాడిద", "Donkey", "🫏"), P("గొర్రె", "Sheep", "🐑"), P("పంది", "Pig", "🐖"), P("ఎద్దు", "Ox", "🐂"), P("గేదె", "Buffalo", "🐃")]),
    WD("p16", "పక్షులు · Birds", [P("చిలుక", "Parrot", "🦜"), P("కాకి", "Crow", "🐦‍⬛"), P("నెమలి", "Peacock", "🦚"), P("హంస", "Swan", "🦢"), P("గద్ద", "Eagle", "🦅"), P("పావురం", "Pigeon", "🕊️"), P("గుడ్లగూబ", "Owl", "🦉"), P("బాతు", "Duck", "🦆")]),
    WD("p17", "వాహనాలు · Vehicles", [P("బస్సు", "Bus", "🚌"), P("కారు", "Car", "🚗"), P("రైలు", "Train", "🚂"), P("విమానం", "Aeroplane", "✈️"), P("సైకిలు", "Bicycle", "🚲"), P("పడవ", "Boat", "⛵"), P("ఆటో", "Auto-rickshaw", "🛺"), P("లారీ", "Lorry", "🚚")]),
    WD("p18", "వృత్తులు · Jobs", [P("డాక్టర్", "Doctor", "🧑‍⚕️"), P("టీచర్", "Teacher", "🧑‍🏫"), P("రైతు", "Farmer", "🧑‍🌾"), P("పోలీసు", "Police", "👮"), P("ఇంజనీర్", "Engineer", "🧑‍💻"), P("డ్రైవర్", "Driver", "🚖"), P("పైలట్", "Pilot", "🧑‍✈️"), P("శాస్త్రవేత్త", "Scientist", "🧑‍🔬")]),
    WD("p19", "బడి వస్తువులు · School things", [P("పుస్తకం", "Book", "📖"), P("పెన్ను", "Pen", "🖊️"), P("పెన్సిల్", "Pencil", "✏️"), P("బ్యాగు", "Bag", "🎒"), P("నోట్‌బుక్", "Notebook", "📓"), P("స్కేలు", "Ruler", "📏"), P("గంట", "Bell", "🔔"), P("నల్లబల్ల", "Blackboard", "⬛")]),
    WD("p20", "ఆకారాలు · Shapes", [P("వృత్తం", "Circle", "⭕"), P("చతురస్రం", "Square", "🟦"), P("త్రిభుజం", "Triangle", "🔺"), P("నక్షత్రం", "Star", "⭐"), P("గుండె", "Heart", "❤️")]),
    WD("p21", "సంఖ్యలు 11–20 · Numbers 11–20", [P("పదకొండు", "Eleven · 11", "1️⃣"), P("పన్నెండు", "Twelve · 12", "🔢"), P("పదమూడు", "Thirteen · 13", "🔢"), P("పద్నాలుగు", "Fourteen · 14", "🔢"), P("పదిహేను", "Fifteen · 15", "🔢"), P("పదహారు", "Sixteen · 16", "🔢"), P("పదిహేడు", "Seventeen · 17", "🔢"), P("పద్దెనిమిది", "Eighteen · 18", "🔢"), P("పంతొమ్మిది", "Nineteen · 19", "🔢"), P("ఇరవై", "Twenty · 20", "🔢")]),
    WD("p22", "పదులు · Tens up to 100", [P("ముప్పై", "Thirty · 30", "🔢"), P("నలభై", "Forty · 40", "🔢"), P("యాభై", "Fifty · 50", "🔢"), P("అరవై", "Sixty · 60", "🔢"), P("డెబ్బై", "Seventy · 70", "🔢"), P("ఎనభై", "Eighty · 80", "🔢"), P("తొంభై", "Ninety · 90", "🔢"), P("వంద", "Hundred · 100", "💯")]),
    WD("p23", "ఋతువులు · Seasons", [P("వేసవి", "Summer", "🌞"), P("వర్షాకాలం", "Rainy season", "🌧️"), P("చలికాలం", "Winter", "❄️"), P("వసంతం", "Spring", "🌸")]),
    WD("p24", "తెలుగు నెలలు · Telugu months", [P("చైత్రం", "Chaitram (Mar–Apr)", "🌿"), P("వైశాఖం", "Vaishakham (Apr–May)", "☀️"), P("జ్యేష్ఠం", "Jyeshtham (May–Jun)", "🔥"), P("ఆషాఢం", "Ashadham (Jun–Jul)", "🌧️"), P("శ్రావణం", "Shravanam (Jul–Aug)", "🪔"), P("భాద్రపదం", "Bhadrapadam (Aug–Sep)", "🐘"), P("ఆశ్వయుజం", "Ashwayujam (Sep–Oct)", "🎉"), P("కార్తీకం", "Karthikam (Oct–Nov)", "🕯️"), P("మార్గశిరం", "Margashiram (Nov–Dec)", "❄️"), P("పుష్యం", "Pushyam (Dec–Jan)", "🪁"), P("మాఘం", "Magham (Jan–Feb)", "🌾"), P("ఫాల్గుణం", "Phalgunam (Feb–Mar)", "🎨")]),
    WD("p25", "బంధువులు 2 · More relatives", [P("బాబాయి", "Father's younger brother", "👨"), P("పిన్ని", "Mother's younger sister", "👩"), P("పెద్దనాన్న", "Father's elder brother", "👨‍🦳"), P("పెద్దమ్మ", "Mother's elder sister", "👩‍🦳"), P("నాయనమ్మ", "Father's mother", "👵"), P("మనవడు", "Grandson", "👦"), P("మనవరాలు", "Granddaughter", "👧"), P("వదిన", "Elder brother's wife", "👩")]),
  );

  W("matalu").lessons.push(
    S("m8", "బడిలో · At school", [Q("టీచర్, నాకు అర్థం కాలేదు.", "Teacher, I did not understand."), Q("మళ్ళీ చెప్పండి, టీచర్.", "Please say it again, teacher."), Q("నేను హోంవర్క్ చేశాను.", "I did my homework."), Q("నా పెన్సిల్ ఎక్కడ ఉంది?", "Where is my pencil?"), Q("ఇది ఎలా రాయాలి?", "How do I write this?")]),
    S("m9", "ఆటలు · Playing together", [Q("మనం ఆడుకుందాం.", "Let's play."), Q("నా వంతు.", "My turn."), Q("నీ వంతు.", "Your turn."), Q("అది నాది.", "That is mine."), Q("నాకు ఇవ్వు.", "Give it to me."), Q("కలిసి ఆడుకుందాం.", "Let's play together.")]),
    S("m10", "రోజంతా · My day", [Q("ఉదయం లేచి పళ్ళు తోముకుంటాను.", "I wake up in the morning and brush my teeth."), Q("స్నానం చేసి బడికి వెళ్తాను.", "I take a bath and go to school."), Q("మధ్యాహ్నం భోజనం చేస్తాను.", "I eat lunch at noon."), Q("సాయంత్రం ఆడుకుంటాను.", "I play in the evening."), Q("రాత్రి కథ వింటాను.", "I listen to a story at night."), Q("తొందరగా పడుకుంటాను.", "I sleep early.")]),
  );

  W("vakyalu").lessons.push(
    S("g11", "వర్ణన · Describing things", [Q("ఇది పెద్ద ఇల్లు.", "This is a big house."), Q("ఆ పువ్వు చాలా అందంగా ఉంది.", "That flower is very beautiful."), Q("ఈ నీళ్ళు చల్లగా ఉన్నాయి.", "This water is cold."), Q("నా చెల్లి చాలా తెలివైనది.", "My younger sister is very clever."), Q("ఈ కూర చాలా కారంగా ఉంది.", "This curry is very spicy.")]),
    S("g12", "కావాలి, వచ్చు · Want and can", [Q("నాకు పాలు కావాలి.", "I want milk."), Q("నాకు ఈత వచ్చు.", "I can swim."), Q("నాకు తెలుగు చదవడం వచ్చు.", "I can read Telugu."), Q("నువ్వు పాడగలవా?", "Can you sing?"), Q("నేను పాడగలను.", "I can sing.")]),
    S("g13", "ఎందుకంటే · If and because", [Q("వర్షం వస్తే ఇంట్లో ఉంటాను.", "If it rains, I will stay home."), Q("ఆకలిగా ఉంది కాబట్టి తింటున్నాను.", "I am eating because I am hungry."), Q("నేను చదువుతాను, ఎందుకంటే పరీక్ష ఉంది.", "I will study because there is an exam."), Q("నువ్వు వస్తే నేను సంతోషిస్తాను.", "If you come, I will be happy.")]),
    S("g14", "ఆజ్ఞలు · Commands", [Q("ఇక్కడికి రా.", "Come here."), Q("నీళ్ళు తాగు.", "Drink water."), Q("తలుపు మూయి.", "Close the door."), Q("లైటు వెయ్యి.", "Switch on the light."), Q("శబ్దం చేయకు.", "Do not make noise.")]),
  );

  W("jeevitam").lessons.push(
    S("j7", "వాతావరణం · Weather", [Q("ఈ రోజు చాలా ఎండగా ఉంది.", "It is very sunny today."), Q("రేపు వర్షం వస్తుందా?", "Will it rain tomorrow?"), Q("చలిగా ఉంది, స్వెటర్ వేసుకో.", "It is cold, wear a sweater."), Q("ఆకాశం మేఘావృతంగా ఉంది.", "The sky is cloudy.")]),
    S("j8", "అతిథులు · Welcoming guests", [Q("రండి, కూర్చోండి.", "Come in, please sit."), Q("మీకు కాఫీ కావాలా, టీ కావాలా?", "Would you like coffee or tea?"), Q("భోజనం చేసి వెళ్ళండి.", "Please eat before you leave."), Q("మళ్ళీ రండి.", "Please come again."), Q("మీరు రావడం మాకు చాలా సంతోషం.", "We are very happy that you came.")]),
    S("j9", "అత్యవసరం · Emergencies", [Q("సహాయం చేయండి!", "Please help!"), Q("అంబులెన్స్ పిలవండి.", "Call an ambulance."), Q("పోలీసులకు ఫోన్ చేయండి.", "Call the police."), Q("నేను తప్పిపోయాను.", "I am lost."), Q("నాకు దారి తెలియదు.", "I do not know the way.")]),
  );

  W("vruttiparam").lessons.push(
    S("f6", "ఈమెయిల్ · Formal email", [Q("గౌరవనీయులైన అధికారికి,", "Respected Sir/Madam,"), Q("నేను ఈ విషయం గురించి రాస్తున్నాను.", "I am writing about this matter."), Q("మీ స్పందన కోసం ఎదురు చూస్తున్నాను.", "I look forward to your response."), Q("ధన్యవాదాలు, భవదీయుడు.", "Thank you, yours faithfully.")]),
    S("f7", "సమావేశంలో · In a meeting", [Q("ఈ ప్రాజెక్ట్ ఎప్పటికి పూర్తవుతుంది?", "By when will this project be completed?"), Q("మనం ఒక నిర్ణయం తీసుకోవాలి.", "We must make a decision."), Q("మీ అభిప్రాయం ఏమిటి?", "What is your opinion?"), Q("ఇది సాధ్యమే అని నేను భావిస్తున్నాను.", "I think this is possible."), Q("సమావేశం ముగిసింది, అందరికీ ధన్యవాదాలు.", "The meeting is over, thank you all.")]),
    { id: "f8", title: "సింహం, ఎలుక · The lion and the mouse", type: "story", items: [
      Q("ఒక అడవిలో సింహం నిద్రపోతోంది.", "In a forest, a lion was sleeping."), Q("ఒక చిన్న ఎలుక సింహం మీద ఎక్కి ఆడుకుంది.", "A small mouse climbed on the lion and played."),
      Q("సింహానికి కోపం వచ్చింది, అది ఎలుకను పట్టుకుంది.", "The lion got angry and caught the mouse."), Q("ఎలుక, నన్ను వదిలేయండి, నేను మీకు సహాయం చేస్తాను అంది.", "The mouse said, please let me go, I will help you."),
      Q("సింహం నవ్వి ఎలుకను వదిలేసింది.", "The lion laughed and let the mouse go."), Q("కొన్ని రోజులకు సింహం వలలో చిక్కుకుంది.", "A few days later, the lion got trapped in a net."),
      Q("ఎలుక వచ్చి వల కొరికింది.", "The mouse came and gnawed the net."), Q("సింహం బయటపడింది.", "The lion got free."), Q("చిన్నవాళ్ళ సహాయం కూడా గొప్పదే.", "Even the help of small ones is great.")] },
  );
})();
