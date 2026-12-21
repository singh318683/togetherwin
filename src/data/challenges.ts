import { lighterVersionFor } from "@/lib/challenge-text";
import type { Challenge, Effort, Pillar } from "@/lib/types";

function challenge(
  id: string,
  title: string,
  description: string,
  titleHi: string,
  detailHi: string,
  pillar: Pillar,
  effort: Effort,
  points: number,
): Challenge {
  return { id, title, description, titleHi, detailHi, pillar, effort, points };
}

export const CHALLENGES: Challenge[] = [
  challenge("mov-01", "15-minute morning stretch", "Wake the body gently with a full-body stretch before the day speeds up.", "सुबह 15 मिनट स्ट्रेचिंग", "दिन शुरू होने से पहले पूरे शरीर को धीरे-धीरे खींचें और जगाएँ।", "movement", "easy", 25),
  challenge("mov-02", "10-minute walk after lunch", "Step outside or around the house for a short, easy walk after your midday meal.", "दोपहर के खाने के बाद 10 मिनट टहलें", "दोपहर के भोजन के बाद घर के आसपास या बाहर थोड़ी देर आराम से चलें।", "movement", "easy", 20),
  challenge("mov-03", "March in place during ad breaks", "Whenever a screen break appears, march in place and keep the blood moving.", "विज्ञापन के दौरान जगह पर चलें", "जब भी स्क्रीन पर छोटा ब्रेक आए, वहीं खड़े-खड़े चलें और शरीर को सक्रिय रखें।", "movement", "easy", 20),
  challenge("mov-04", "Park farther and walk the extra steps", "Choose the farther spot, the longer corridor, or the extra lap on purpose.", "थोड़ा दूर पार्क करें और extra कदम चलें", "जानबूझकर दूर वाली जगह, लंबा रास्ता या एक अतिरिक्त चक्कर चुनें।", "movement", "easy", 25),
  challenge("mov-05", "Desk stretch once an hour", "Stand, roll your shoulders, and reach overhead each hour you are sitting.", "हर घंटे डेस्क पर स्ट्रेच करें", "बैठे-बैठे हर घंटे खड़े हों, कंधे घुमाएँ और हाथ ऊपर उठाएँ।", "movement", "easy", 20),
  challenge("mov-06", "Gentle evening stroll", "Take a calm 10–15 minute walk after sunset, at a pace that feels kind.", "शाम की हल्की सैर", "सूरज ढलने के बाद 10–15 मिनट आराम से टहलें, बिना जल्दबाज़ी के।", "movement", "easy", 25),
  challenge("mov-07", "Dance to 3 favorite songs", "Put on three songs you love and move freely until the last chorus.", "अपने 3 पसंदीदा गानों पर नाचें", "तीन मनपसंद गाने लगाएँ और आखिरी कोरस तक खुलकर हिलें-डुलें।", "movement", "easy", 25),
  challenge("mov-08", "Stand and stretch every hour", "Break up sitting with a one-minute stand-and-stretch, every hour you can.", "हर घंटे खड़े होकर स्ट्रेच करें", "जितना हो सके, हर घंटे एक मिनट खड़े होकर शरीर खींचें।", "movement", "easy", 20),
  challenge("mov-09", "Take the stairs all day", "Skip the lift or escalator today and choose the stairs whenever it is safe.", "आज पूरा दिन सीढ़ियाँ चढ़ें", "जहाँ सुरक्षित हो, लिफ्ट या एस्केलेटर छोड़कर सीढ़ियाँ चुनें।", "movement", "medium", 35),
  challenge("mov-10", "20-minute brisk walk after dinner", "Walk at a pace that warms you up, for twenty honest minutes after dinner.", "रात के खाने के बाद 20 मिनट तेज़ चलें", "रात के भोजन के बाद बीस मिनट ऐसी चाल से चलें जिससे शरीर गर्म हो जाए।", "movement", "medium", 40),
  challenge("mov-11", "30-minute cycle or stationary ride", "Ride a bicycle or stationary cycle for half an hour at a steady pace.", "30 मिनट साइकिल या स्टेशनरी राइड", "आधे घंटे साइकिल या घर वाली साइकिल पर स्थिर गति से चलें।", "movement", "medium", 40),
  challenge("mov-12", "25-minute yoga flow", "Follow a gentle or moderate yoga flow for twenty-five minutes.", "25 मिनट योग फ्लो", "पच्चीस मिनट हल्का या मध्यम योग प्रवाह करें।", "movement", "medium", 40),
  challenge("mov-13", "Walk a nearby errand", "If it is safe and close, walk to a shop, park, or neighbor instead of riding.", "पास का काम पैदल निपटाएँ", "अगर सुरक्षित और पास हो, तो गाड़ी की जगह दुकान, पार्क या पड़ोसी तक पैदल जाएँ।", "movement", "medium", 35),
  challenge("mov-14", "3 rounds of squats and wall push-ups", "Complete three easy rounds of bodyweight squats and wall push-ups.", "स्क्वैट और वॉल पुश-अप के 3 राउंड", "शरीर के भार वाले स्क्वैट और दीवार वाले पुश-अप के तीन आसान राउंड पूरे करें।", "movement", "medium", 35),
  challenge("mov-15", "40-minute nature walk", "Spend forty minutes walking outdoors, noticing trees, sky, and your breath.", "40 मिनट प्रकृति में टहलें", "चालीस मिनट बाहर चलें और पेड़, आसमान तथा अपनी साँस पर ध्यान दें।", "movement", "medium", 45),
  challenge("mov-16", "Active family game for 30 minutes", "Play catch, badminton, hide-and-seek, or any moving game together.", "30 मिनट परिवार के साथ सक्रिय खेल", "कैच, बैडमिंटन, छुपन-छुपाई या कोई भी चलने-फिरने वाला खेल साथ खेलें।", "movement", "medium", 40),
  challenge("mov-17", "20-minute home strength session", "Use bodyweight or household items for a simple twenty-minute strength set.", "घर पर 20 मिनट मज़बूती वाला व्यायाम", "शरीर के भार या घर की चीज़ों से बीस मिनट का सरल स्ट्रेंथ सेट करें।", "movement", "medium", 40),
  challenge("mov-18", "Walk 10,000 steps today", "Aim for ten thousand steps before tomorrow's 9:00 AM IST reset.", "आज 10,000 कदम चलें", "कल सुबह 9:00 बजे IST से पहले दस हज़ार कदम पूरे करने की कोशिश करें।", "movement", "stretch", 50),
  challenge("mov-19", "45-minute workout of your choice", "Choose a workout you enjoy and give it a full forty-five minutes.", "अपनी पसंद का 45 मिनट वर्कआउट", "जो व्यायाम आपको अच्छा लगे, उसे पूरे पैंतालीस मिनट दें।", "movement", "stretch", 55),
  challenge("mov-20", "Walk 12,000 steps today", "Go a little farther than usual and gather twelve thousand steps.", "आज 12,000 कदम चलें", "रोज़ से थोड़ा आगे बढ़ें और बारह हज़ार कदम इकट्ठा करें।", "movement", "stretch", 60),
  challenge("mov-21", "30-minute jog or run-walk intervals", "Jog, or mix jogging and walking, for thirty minutes at your own pace.", "30 मिनट जॉग या वॉक-रन", "तीस मिनट अपनी गति से दौड़ें, या दौड़ और चाल मिलाकर चलें।", "movement", "stretch", 55),
  challenge("mov-22", "60-minute hike or long outdoor walk", "Give yourself a full hour outside on foot, steady and unhurried.", "60 मिनट लंबी बाहरी सैर या हाइक", "पूरा एक घंटा बाहर पैदल चलें, स्थिर और बिना जल्दबाज़ी के।", "movement", "stretch", 60),
  challenge("mov-23", "20-minute dance cardio or HIIT", "Pick a follow-along dance or interval session and finish all twenty minutes.", "20 मिनट डांस कार्डियो या HIIT", "कोई फॉलो-अलॉन्ग डांस या इंटरवल सेशन चुनें और पूरे बीस मिनट पूरा करें।", "movement", "stretch", 50),
  challenge("mov-24", "8,000 steps before evening", "Front-load your movement and reach eight thousand steps before dusk.", "शाम से पहले 8,000 कदम", "दिन में पहले ही चलें और शाम ढलने से पहले आठ हज़ार कदम पूरे करें।", "movement", "stretch", 50),
  challenge("mov-25", "Walk or cycle both ways for a commute", "If it is safe, walk or cycle to and from one regular trip today.", "आने-जाने का एक सफर पैदल या साइकिल से", "अगर सुरक्षित हो, तो आज एक रोज़ के सफर में दोनों तरफ पैदल या साइकिल से जाएँ।", "movement", "stretch", 55),

  challenge("hyd-01", "Start the morning with warm water", "Drink a glass of warm water soon after waking, before tea or coffee.", "सुबह गुनगुना पानी पिएँ", "उठते ही चाय या कॉफी से पहले एक गिलास गुनगुना पानी पिएँ।", "hydration", "easy", 20),
  challenge("hyd-02", "Carry a water bottle all day", "Keep a bottle nearby and sip from it whenever you remember.", "पूरा दिन पानी की बोतल साथ रखें", "बोतल पास रखें और जब याद आए, थोड़ा-थोड़ा पानी पिएँ।", "hydration", "easy", 20),
  challenge("hyd-03", "A glass of water with each meal", "Pause and drink a full glass of water with breakfast, lunch, and dinner.", "हर भोजन के साथ एक गिलास पानी", "नाश्ता, दोपहर और रात के खाने के साथ एक पूरा गिलास पानी पिएँ।", "hydration", "easy", 25),
  challenge("hyd-04", "Swap one sugary drink for water", "Replace one sweet drink with water, nimbu pani, or unsweetened tea.", "एक मीठा पेय पानी से बदलें", "एक मीठे पेय की जगह पानी, नींबू पानी या बिना चीनी वाली चाय लें।", "hydration", "easy", 25),
  challenge("hyd-05", "Herbal tea instead of a second coffee", "If you usually reach for another coffee, choose a caffeine-free cup instead.", "दूसरी कॉफी की जगह हर्बल चाय", "अगर दूसरी कॉफी की आदत है, तो आज कैफीन-रहित कप चुनें।", "hydration", "easy", 20),
  challenge("hyd-06", "Add lemon or cucumber to your water", "Make water more inviting with a slice of lemon, cucumber, or mint.", "पानी में नींबू या खीरा डालें", "नींबू, खीरा या पुदीना डालकर पानी को और अच्छा बनाएँ।", "hydration", "easy", 20),
  challenge("hyd-07", "Water before every cup of chai", "Drink a glass of water before each cup of tea or coffee today.", "हर चाय से पहले पानी", "आज हर कप चाय या कॉफी से पहले एक गिलास पानी पिएँ।", "hydration", "easy", 25),
  challenge("hyd-08", "Finish a full bottle before noon", "Empty one water bottle before midday, then keep sipping after.", "दोपहर से पहले एक बोतल खत्म करें", "दोपहर से पहले एक पानी की बोतल खत्म करें, फिर बाद में भी पीते रहें।", "hydration", "easy", 25),
  challenge("hyd-09", "Drink 8 glasses of water", "Honor-system goal: eight glasses of water across the day.", "8 गिलास पानी पिएँ", "भरोसे वाला लक्ष्य: दिन भर में आठ गिलास पानी।", "hydration", "medium", 35),
  challenge("hyd-10", "Zero sugary drinks today", "Skip soda, sweetened juice, and sugary packaged drinks until the next drop.", "आज कोई मीठा पेय नहीं", "अगली चुनौती तक सोडा, मीठा जूस और पैकेट वाले मीठे पेय छोड़ दें।", "hydration", "medium", 40),
  challenge("hyd-11", "No caffeine after 2 PM", "Enjoy morning tea or coffee if you like, then switch to caffeine-free drinks.", "दोपहर 2 बजे के बाद कैफीन नहीं", "सुबह चाय-कॉफी लें, फिर दोपहर 2 बजे के बाद कैफीन छोड़ दें।", "hydration", "medium", 35),
  challenge("hyd-12", "Infused water instead of evening soda", "If evenings usually mean a fizzy drink, pour infused water instead.", "शाम के सोडा की जगह फ्लेवर्ड पानी", "अगर शाम को फिज़ी ड्रिंक की आदत है, तो आज फलों वाला पानी लें।", "hydration", "medium", 35),
  challenge("hyd-13", "Water first thing and mid-afternoon", "Bookend the busy hours with a full glass on waking and again after lunch.", "सुबह और दोपहर बाद पानी", "उठते ही और दोपहर के खाने के बाद एक-एक पूरा गिलास पानी पिएँ।", "hydration", "medium", 35),
  challenge("hyd-14", "No packaged juice today", "Choose whole fruit or water instead of cartons and bottles of juice.", "आज पैकेट वाला जूस नहीं", "डिब्बे या बोतल वाले जूस की जगह फल या पानी चुनें।", "hydration", "medium", 40),
  challenge("hyd-15", "Buttermilk or coconut water, unsweetened", "Pick a traditional unsweetened cooler instead of a sweet bottled drink.", "बिना चीनी की छाछ या नारियल पानी", "मीठे बोतल वाले पेय की जगह बिना चीनी वाली छाछ या नारियल पानी लें।", "hydration", "medium", 35),
  challenge("hyd-16", "About 2.5 liters of fluids", "Sip water, milk, or unsweet tea until you reach roughly two and a half liters.", "लगभग 2.5 लीटर तरल पदार्थ", "पानी, दूध या बिना चीनी वाली चाय मिलाकर लगभग ढाई लीटर तक पिएँ।", "hydration", "medium", 40),
  challenge("hyd-17", "Only water, milk, or unsweet tea", "Keep drinks simple today: water, milk, or tea and coffee without sugar.", "सिर्फ पानी, दूध या बिना चीनी की चाय", "आज पेय सरल रखें: पानी, दूध, या बिना चीनी की चाय-कॉफी।", "hydration", "medium", 45),
  challenge("hyd-18", "Drink 10 glasses of water", "A stretch hydration day: ten glasses of water, spaced kindly.", "10 गिलास पानी पिएँ", "थोड़ा कठिन दिन: आराम से पूरे दिन में दस गिलास पानी।", "hydration", "stretch", 50),
  challenge("hyd-19", "Zero caffeine all day", "Skip tea, coffee, cola, and energy drinks from morning to night.", "पूरा दिन कैफीन नहीं", "सुबह से रात तक चाय, कॉफी, कोला और एनर्जी ड्रिंक छोड़ दें।", "hydration", "stretch", 50),
  challenge("hyd-20", "No sweetened beverages of any kind", "Water, unsweet tea, and plain milk only — no sugar in the glass.", "किसी भी तरह का मीठा पेय नहीं", "सिर्फ पानी, बिना चीनी की चाय और सादा दूध — गिलास में चीनी नहीं।", "hydration", "stretch", 55),
  challenge("hyd-21", "Aim for 3 liters of water", "A generous water day: about three liters, sipped steadily.", "3 लीटर पानी का लक्ष्य", "उदार पानी वाला दिन: लगभग तीन लीटर, धीरे-धीरे घूँट लेकर।", "hydration", "stretch", 60),
  challenge("hyd-22", "Water at both ends of the day, 8+ glasses", "Start and finish with water, and reach at least eight glasses in between.", "दिन की शुरुआत और अंत पानी से, 8+ गिलास", "दिन पानी से शुरू और खत्म करें, और बीच में कम से कम आठ गिलास पिएँ।", "hydration", "stretch", 50),
  challenge("hyd-23", "Replace every chai with a herbal infusion", "Keep the ritual of a warm cup, and brew it caffeine-free today.", "हर चाय की जगह हर्बल काढ़ा", "गर्म कप की आदत रखें, लेकिन आज उसे कैफीन-रहित बनाएँ।", "hydration", "stretch", 50),
  challenge("hyd-24", "No caffeine and no sugary drinks", "A clean-sips day: nothing caffeinated and nothing sweetened.", "न कैफीन, न मीठा पेय", "साफ घूँट वाला दिन: न कैफीन, न चीनी वाला पेय।", "hydration", "stretch", 60),
  challenge("hyd-25", "Hydrate every waking hour", "Take a few sips of water each hour you are awake.", "जागते हर घंटे पानी पिएँ", "जब तक जाग रहे हों, हर घंटे पानी के कुछ घूँट लें।", "hydration", "stretch", 55),

  challenge("eat-01", "Fruit or veggie with every meal", "Add a fruit or vegetable to breakfast, lunch, and dinner.", "हर भोजन के साथ फल या सब्ज़ी", "नाश्ता, दोपहर और रात के खाने में फल या सब्ज़ी ज़रूर शामिल करें।", "mindful-eating", "easy", 30),
  challenge("eat-02", "Breakfast within 90 minutes of waking", "Give yourself a simple morning meal within an hour and a half of waking.", "उठने के 90 मिनट में नाश्ता", "जागने के डेढ़ घंटे के अंदर एक सादा सुबह का भोजन करें।", "mindful-eating", "easy", 25),
  challenge("eat-03", "Three deep breaths before each meal", "Pause, breathe, and begin eating only after three slow breaths.", "हर भोजन से पहले तीन गहरी साँसें", "रुकें, साँस लें, और तीन धीमी साँसों के बाद ही खाना शुरू करें।", "mindful-eating", "easy", 20),
  challenge("eat-04", "Phone away during one meal", "Eat at least one meal with the phone in another room.", "एक भोजन के समय फोन दूर रखें", "कम से कम एक भोजन फोन दूसरे कमरे में रखकर करें।", "mindful-eating", "easy", 25),
  challenge("eat-05", "A handful of nuts or seeds", "Choose a small handful of nuts or seeds when you want a snack.", "मुट्ठी भर मेवे या बीज", "जब स्नैक मन करे, तो थोड़े मेवे या बीज चुनें।", "mindful-eating", "easy", 20),
  challenge("eat-06", "Fruit when you want something sweet", "If a sweet craving arrives, answer it with fruit first.", "मीठा मन हो तो पहले फल", "मीठे की इच्छा हो तो पहले फल खाएँ।", "mindful-eating", "easy", 25),
  challenge("eat-07", "Eat slowly and stop at comfortable fullness", "Put the spoon down between bites and stop when you feel comfortably fed.", "धीरे खाएँ और आराम से पेट भरने पर रुकें", "कौर के बीच चम्मच रखें और जब आराम से पेट भर जाए, तब रुक जाएँ।", "mindful-eating", "easy", 25),
  challenge("eat-08", "Salad or sabzi with lunch", "Make sure lunch includes a vegetable dish or a simple salad.", "दोपहर के खाने में सलाद या सब्ज़ी", "दोपहर के भोजन में सब्ज़ी या सादा सलाद ज़रूर रखें।", "mindful-eating", "easy", 25),
  challenge("eat-09", "No snacking after 8:30 PM", "Finish eating by 8:30 PM and let the kitchen rest for the night.", "रात 8:30 के बाद कुछ न खाएँ", "रात 8:30 बजे तक खाना खत्म करें और रसोई को आराम दें।", "mindful-eating", "medium", 40),
  challenge("eat-10", "100% home-cooked meals", "Every meal today comes from a home kitchen, not a packet or takeaway.", "आज सारा खाना घर का", "आज हर भोजन घर की रसोई से हो, पैकेट या बाहर का नहीं।", "mindful-eating", "medium", 45),
  challenge("eat-11", "Half your plate vegetables", "At lunch and dinner, fill half the plate with vegetables.", "थाली का आधा हिस्सा सब्ज़ियाँ", "दोपहर और रात के खाने में आधी थाली सब्ज़ियों से भरें।", "mindful-eating", "medium", 40),
  challenge("eat-12", "No fried snacks today", "Skip chips, pakoras, and other fried bites until tomorrow's drop.", "आज तला-भुना स्नैक नहीं", "कल की चुनौती तक चिप्स, पकोड़े और अन्य तली चीज़ें छोड़ दें।", "mindful-eating", "medium", 40),
  challenge("eat-13", "Pack or cook a homemade meal", "Prepare at least one meal yourself instead of ordering in.", "एक भोजन खुद बनाएँ या पैक करें", "बाहर से मँगाने की जगह कम से कम एक भोजन खुद तैयार करें।", "mindful-eating", "medium", 35),
  challenge("eat-14", "One screen-free meal", "Sit down for one meal with no TV, phone, or laptop.", "एक भोजन बिना स्क्रीन के", "एक भोजन टीवी, फोन या लैपटॉप के बिना बैठकर करें।", "mindful-eating", "medium", 35),
  challenge("eat-15", "Fruit instead of dessert", "After dinner, choose fruit if you want something sweet.", "मीठे की जगह फल", "रात के खाने के बाद मीठा मन हो तो फल चुनें।", "mindful-eating", "medium", 35),
  challenge("eat-16", "Cook with a little less oil", "Make today's cooking a touch lighter than your usual tadka or fry.", "आज थोड़ा कम तेल इस्तेमाल करें", "आज का खाना रोज़ के तड़के या तलने से थोड़ा हल्का बनाएँ।", "mindful-eating", "medium", 40),
  challenge("eat-17", "Protein in every meal", "Include dal, paneer, eggs, curd, beans, fish, or another protein at each meal.", "हर भोजन में प्रोटीन", "हर भोजन में दाल, पनीर, अंडे, दही, राजमा, मछली या कोई और प्रोटीन रखें।", "mindful-eating", "medium", 40),
  challenge("eat-18", "Keep daily intake under 1,500 kcal", "Honor-system stretch: keep today's eating around or under 1,500 calories.", "आज 1,500 कैलोरी के आसपास रहें", "भरोसे वाला कठिन लक्ष्य: आज का खाना लगभग 1,500 कैलोरी या उससे कम रखें।", "mindful-eating", "stretch", 60),
  challenge("eat-19", "No added sugar today", "Skip sweets, sweet drinks, and extra sugar in tea or coffee.", "आज अतिरिक्त चीनी नहीं", "मिठाई, मीठे पेय और चाय-कॉफी की अतिरिक्त चीनी छोड़ दें।", "mindful-eating", "stretch", 55),
  challenge("eat-20", "Three home meals, no takeout", "Breakfast, lunch, and dinner all homemade, with no delivery.", "तीनों भोजन घर के, कोई डिलीवरी नहीं", "नाश्ता, दोपहर और रात का खाना घर का हो, बाहर से न मँगवाएँ।", "mindful-eating", "stretch", 50),
  challenge("eat-21", "Kitchen closed after 7:30 PM", "Finish dinner early and keep snacks and screens down after 7:30 PM.", "रात 7:30 के बाद रसोई बंद", "जल्दी रात का खाना करें और 7:30 के बाद स्नैक व स्क्रीन कम रखें।", "mindful-eating", "stretch", 50),
  challenge("eat-22", "Whole foods only today", "Choose foods close to their natural form: grains, dals, produce, dairy, eggs.", "आज सिर्फ साबुत और प्राकृतिक भोजन", "अनाज, दालें, फल-सब्ज़ी, दूध और अंडे जैसी प्राकृतिक चीज़ें चुनें।", "mindful-eating", "stretch", 60),
  challenge("eat-23", "Plant-forward full day", "Build every meal around plants, with dairy or eggs if that is your usual.", "पूरा दिन पौधों वाले भोजन पर", "हर भोजन पौधों पर आधारित रखें; अगर रोज़ लेते हैं तो दूध या अंडे भी चलेंगे।", "mindful-eating", "stretch", 50),
  challenge("eat-24", "No packaged snacks all day", "If you snack, make it fruit, nuts, or something cooked at home.", "पूरा दिन पैकेट वाला स्नैक नहीं", "स्नैक लेना हो तो फल, मेवे या घर का बना कुछ लें।", "mindful-eating", "stretch", 50),
  challenge("eat-25", "Plan tomorrow's meals tonight", "After a calm dinner, jot a simple plan for tomorrow's three meals.", "आज रात कल के भोजन की योजना", "शांत रात्रि भोजन के बाद कल के तीन भोजन की सरल योजना लिखें।", "mindful-eating", "stretch", 50),

  challenge("rest-01", "Morning sunlight", "Step outside or sit by a window for a few minutes of morning light.", "सुबह की धूप लें", "कुछ मिनट बाहर जाएँ या खिड़की के पास बैठकर सुबह की रोशनी लें।", "rest", "easy", 25),
  challenge("rest-02", "5-minute gratitude note", "Write or say three things you are grateful for today.", "5 मिनट कृतज्ञता लिखें", "आज जिन तीन बातों के लिए आभारी हैं, उन्हें लिखें या बोलें।", "rest", "easy", 20),
  challenge("rest-03", "Make the bed and open a window", "Start the room fresh: smooth the bed and let in a little air.", "बिस्तर ठीक करें और खिड़की खोलें", "कमरा ताज़ा करें: बिस्तर समेटें और थोड़ी हवा आने दें।", "rest", "easy", 20),
  challenge("rest-04", "10-minute tidy that calms your space", "Clear one surface or corner so the room feels easier to be in.", "10 मिनट में जगह व्यवस्थित करें", "एक सतह या कोना साफ करें ताकि कमरा हल्का लगे।", "rest", "easy", 20),
  challenge("rest-05", "5 minutes of fresh air", "Step outside or onto a balcony and breathe without a screen.", "5 मिनट ताज़ी हवा", "बाहर या बालकनी पर जाएँ और बिना स्क्रीन के साँस लें।", "rest", "easy", 20),
  challenge("rest-06", "Write tomorrow's top 3 priorities", "Before bed, note the three things that would make tomorrow feel lighter.", "कल की 3 मुख्य बातें लिखें", "सोने से पहले वे तीन काम लिखें जिनसे कल हल्का लगे।", "rest", "easy", 20),
  challenge("rest-07", "Call or message someone you love", "Reach out with a kind word to family or a friend.", "किसी अपने को फोन या संदेश करें", "परिवार या दोस्त को एक प्यारी बात कहें।", "rest", "easy", 25),
  challenge("rest-08", "5-minute body scan before sleep", "Lie down and slowly notice each part of the body, from toes to forehead.", "सोने से पहले 5 मिनट बॉडी स्कैन", "लेटकर पैर की उँगलियों से माथे तक शरीर के हर हिस्से को धीरे से महसूस करें।", "rest", "easy", 25),
  challenge("rest-09", "10 minutes of deep breathing or pranayama", "Sit comfortably and practice slow breathing or simple pranayama.", "10 मिनट गहरी साँस या प्राणायाम", "आराम से बैठकर धीमी साँस या सरल प्राणायाम करें।", "rest", "easy", 30),
  challenge("rest-10", "Sleep 7+ hours tonight", "Give yourself a real night of rest: seven hours or more.", "आज रात 7 घंटे या अधिक सोएँ", "अपने लिए सच्ची रात की नींद रखें: सात घंटे या उससे ज़्यादा।", "rest", "medium", 40),
  challenge("rest-11", "20-minute digital sunset", "Dim the screens and spend twenty minutes winding down.", "20 मिनट डिजिटल सनसेट", "स्क्रीन धीमी करें और बीस मिनट शांत होकर दिन समेटें।", "rest", "medium", 35),
  challenge("rest-12", "Lights out by 11 PM", "Be in bed with lights out by eleven, ready for sleep.", "रात 11 बजे तक बत्ती बंद", "ग्यारह बजे तक बिस्तर पर हों और बत्ती बंद कर सोने को तैयार हों।", "rest", "medium", 40),
  challenge("rest-13", "15-minute guided meditation", "Follow a short guided meditation and stay with it to the end.", "15 मिनट गाइडेड मेडिटेशन", "एक छोटा गाइडेड ध्यान लगाएँ और अंत तक साथ रहें।", "rest", "medium", 35),
  challenge("rest-14", "No phone in the bedroom", "Charge the phone outside the bedroom and let the night stay quiet.", "बेडरूम में फोन नहीं", "फोन बेडरूम के बाहर चार्ज करें और रात शांत रखें।", "rest", "medium", 40),
  challenge("rest-15", "30-minute hobby with no goal", "Spend half an hour on something enjoyable that is not productive work.", "बिना लक्ष्य के 30 मिनट का शौक", "आधे घंटे कोई ऐसी चीज़ करें जो बस अच्छी लगे, काम न हो।", "rest", "medium", 35),
  challenge("rest-16", "Journal for 10 minutes", "Write freely for ten minutes about the day, without editing.", "10 मिनट डायरी लिखें", "बिना काट-छाँट के दस मिनट दिन के बारे में खुलकर लिखें।", "rest", "medium", 35),
  challenge("rest-17", "20-minute rest without scrolling", "Lie down or sit quietly for twenty minutes with no feed and no inbox.", "बिना स्क्रॉल किए 20 मिनट आराम", "बीस मिनट चुपचाप बैठें या लेटें, बिना फीड और इनबॉक्स के।", "rest", "medium", 35),
  challenge("rest-18", "1 hour screen-free before bed", "Put screens away a full hour before sleep and let the evening soften.", "सोने से 1 घंटा पहले स्क्रीन बंद", "नींद से पूरा एक घंटा पहले स्क्रीन रख दें और शाम को नरम होने दें।", "rest", "stretch", 50),
  challenge("rest-19", "Sleep 8 hours tonight", "Protect a full eight hours of sleep as today's stretch goal.", "आज रात 8 घंटे सोएँ", "आज के कठिन लक्ष्य के रूप में पूरे आठ घंटे की नींद बचाएँ।", "rest", "stretch", 50),
  challenge("rest-20", "Screen-free evening after 8 PM", "After eight, keep the rest of the night free of phones and TV.", "रात 8 बजे के बाद स्क्रीन नहीं", "आठ बजे के बाद रात फोन और टीवी से मुक्त रखें।", "rest", "stretch", 55),
  challenge("rest-21", "20 minutes of pranayama and meditation", "Split twenty quiet minutes between breathwork and stillness.", "20 मिनट प्राणायाम और ध्यान", "बीस शांत मिनट साँस के अभ्यास और ठहराव में बाँटें।", "rest", "stretch", 50),
  challenge("rest-22", "Wake without snooze, then morning light", "Rise with the first alarm and step into daylight soon after.", "स्नूज़ के बिना उठें, फिर सुबह की रोशनी", "पहली अलार्म पर उठें और जल्दी दिन की रोशनी में जाएँ।", "rest", "stretch", 50),
  challenge("rest-23", "2 hours screen-free before bed", "Give the last two hours of the day back to rest, reading, or conversation.", "सोने से 2 घंटे पहले स्क्रीन बंद", "दिन के आखिरी दो घंटे आराम, पढ़ाई या बातचीत को दें।", "rest", "stretch", 60),
  challenge("rest-24", "Full wind-down: stretch, breathe, read", "Close the day with a short stretch, a few minutes of breath, and a few pages.", "दिन समेटें: स्ट्रेच, साँस, पढ़ाई", "दिन को हल्की स्ट्रेच, कुछ मिनट साँस और कुछ पन्नों से बंद करें।", "rest", "stretch", 55),
  challenge("rest-25", "Keep sleep and wake times steady", "Go to bed and wake within thirty minutes of your intended times.", "सोने और उठने का समय स्थिर रखें", "अपने तय समय से तीस मिनट के अंदर सोएँ और उठें।", "rest", "stretch", 50),
];

for (const item of CHALLENGES) {
  const lighter = lighterVersionFor(item);
  item.lighterVersion = lighter.en;
  item.lighterVersionHi = lighter.hi;
}

export const CHALLENGE_COUNT = CHALLENGES.length;

export function getChallengeById(id: string): Challenge | undefined {
  return CHALLENGES.find((item) => item.id === id);
}

export function challengesByPillar(pillar: Pillar): Challenge[] {
  return CHALLENGES.filter((item) => item.pillar === pillar);
}

export function pickAutoChallenge(recentIds: string[] = []): Challenge {
  const recent = new Set(recentIds);
  const fresh = CHALLENGES.filter((item) => !recent.has(item.id));
  const pool = fresh.length > 0 ? fresh : CHALLENGES;
  return pool[Math.floor(Math.random() * pool.length)];
}

export function searchChallenges(options: {
  query?: string;
  pillar?: Pillar | "all";
  effort?: Effort | "all";
}): Challenge[] {
  const query = options.query?.trim().toLowerCase() ?? "";
  return CHALLENGES.filter((item) => {
    if (options.pillar && options.pillar !== "all" && item.pillar !== options.pillar) {
      return false;
    }
    if (options.effort && options.effort !== "all" && item.effort !== options.effort) {
      return false;
    }
    if (!query) return true;
    return (
      item.title.toLowerCase().includes(query) ||
      item.description.toLowerCase().includes(query) ||
      item.titleHi.toLowerCase().includes(query) ||
      item.detailHi.toLowerCase().includes(query) ||
      item.pillar.includes(query)
    );
  });
}
