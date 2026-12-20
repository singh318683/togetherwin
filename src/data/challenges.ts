import type { Challenge, Effort, Pillar } from "@/lib/types";

function challenge(
  id: string,
  title: string,
  description: string,
  pillar: Pillar,
  effort: Effort,
  points: number,
): Challenge {
  return { id, title, description, pillar, effort, points };
}

export const CHALLENGES: Challenge[] = [
  // Movement — 25
  challenge("mov-01", "15-minute morning stretch", "Wake the body gently with a full-body stretch before the day speeds up.", "movement", "easy", 25),
  challenge("mov-02", "10-minute walk after lunch", "Step outside or around the house for a short, easy walk after your midday meal.", "movement", "easy", 20),
  challenge("mov-03", "March in place during ad breaks", "Whenever a screen break appears, march in place and keep the blood moving.", "movement", "easy", 20),
  challenge("mov-04", "Park farther and walk the extra steps", "Choose the farther spot, the longer corridor, or the extra lap on purpose.", "movement", "easy", 25),
  challenge("mov-05", "Desk stretch once an hour", "Stand, roll your shoulders, and reach overhead each hour you are sitting.", "movement", "easy", 20),
  challenge("mov-06", "Gentle evening stroll", "Take a calm 10–15 minute walk after sunset, at a pace that feels kind.", "movement", "easy", 25),
  challenge("mov-07", "Dance to 3 favorite songs", "Put on three songs you love and move freely until the last chorus.", "movement", "easy", 25),
  challenge("mov-08", "Stand and stretch every hour", "Break up sitting with a one-minute stand-and-stretch, every hour you can.", "movement", "easy", 20),
  challenge("mov-09", "Take the stairs all day", "Skip the lift or escalator today and choose the stairs whenever it is safe.", "movement", "medium", 35),
  challenge("mov-10", "20-minute brisk walk after dinner", "Walk at a pace that warms you up, for twenty honest minutes after dinner.", "movement", "medium", 40),
  challenge("mov-11", "30-minute cycle or stationary ride", "Ride a bicycle or stationary cycle for half an hour at a steady pace.", "movement", "medium", 40),
  challenge("mov-12", "25-minute yoga flow", "Follow a gentle or moderate yoga flow for twenty-five minutes.", "movement", "medium", 40),
  challenge("mov-13", "Walk a nearby errand", "If it is safe and close, walk to a shop, park, or neighbor instead of riding.", "movement", "medium", 35),
  challenge("mov-14", "3 rounds of squats and wall push-ups", "Complete three easy rounds of bodyweight squats and wall push-ups.", "movement", "medium", 35),
  challenge("mov-15", "40-minute nature walk", "Spend forty minutes walking outdoors, noticing trees, sky, and your breath.", "movement", "medium", 45),
  challenge("mov-16", "Active family game for 30 minutes", "Play catch, badminton, hide-and-seek, or any moving game together.", "movement", "medium", 40),
  challenge("mov-17", "20-minute home strength session", "Use bodyweight or household items for a simple twenty-minute strength set.", "movement", "medium", 40),
  challenge("mov-18", "Walk 10,000 steps today", "Aim for ten thousand steps before tomorrow's 9:00 AM IST reset.", "movement", "stretch", 50),
  challenge("mov-19", "45-minute workout of your choice", "Choose a workout you enjoy and give it a full forty-five minutes.", "movement", "stretch", 55),
  challenge("mov-20", "Walk 12,000 steps today", "Go a little farther than usual and gather twelve thousand steps.", "movement", "stretch", 60),
  challenge("mov-21", "30-minute jog or run-walk intervals", "Jog, or mix jogging and walking, for thirty minutes at your own pace.", "movement", "stretch", 55),
  challenge("mov-22", "60-minute hike or long outdoor walk", "Give yourself a full hour outside on foot, steady and unhurried.", "movement", "stretch", 60),
  challenge("mov-23", "20-minute dance cardio or HIIT", "Pick a follow-along dance or interval session and finish all twenty minutes.", "movement", "stretch", 50),
  challenge("mov-24", "8,000 steps before evening", "Front-load your movement and reach eight thousand steps before dusk.", "movement", "stretch", 50),
  challenge("mov-25", "Walk or cycle both ways for a commute", "If it is safe, walk or cycle to and from one regular trip today.", "movement", "stretch", 55),

  // Hydration — 25
  challenge("hyd-01", "Start the morning with warm water", "Drink a glass of warm water soon after waking, before tea or coffee.", "hydration", "easy", 20),
  challenge("hyd-02", "Carry a water bottle all day", "Keep a bottle nearby and sip from it whenever you remember.", "hydration", "easy", 20),
  challenge("hyd-03", "A glass of water with each meal", "Pause and drink a full glass of water with breakfast, lunch, and dinner.", "hydration", "easy", 25),
  challenge("hyd-04", "Swap one sugary drink for water", "Replace one sweet drink with water, nimbu pani, or unsweetened tea.", "hydration", "easy", 25),
  challenge("hyd-05", "Herbal tea instead of a second coffee", "If you usually reach for another coffee, choose a caffeine-free cup instead.", "hydration", "easy", 20),
  challenge("hyd-06", "Add lemon or cucumber to your water", "Make water more inviting with a slice of lemon, cucumber, or mint.", "hydration", "easy", 20),
  challenge("hyd-07", "Water before every cup of chai", "Drink a glass of water before each cup of tea or coffee today.", "hydration", "easy", 25),
  challenge("hyd-08", "Finish a full bottle before noon", "Empty one water bottle before midday, then keep sipping after.", "hydration", "easy", 25),
  challenge("hyd-09", "Drink 8 glasses of water", "Honor-system goal: eight glasses of water across the day.", "hydration", "medium", 35),
  challenge("hyd-10", "Zero sugary drinks today", "Skip soda, sweetened juice, and sugary packaged drinks until the next drop.", "hydration", "medium", 40),
  challenge("hyd-11", "No caffeine after 2 PM", "Enjoy morning tea or coffee if you like, then switch to caffeine-free drinks.", "hydration", "medium", 35),
  challenge("hyd-12", "Infused water instead of evening soda", "If evenings usually mean a fizzy drink, pour infused water instead.", "hydration", "medium", 35),
  challenge("hyd-13", "Water first thing and mid-afternoon", "Bookend the busy hours with a full glass on waking and again after lunch.", "hydration", "medium", 35),
  challenge("hyd-14", "No packaged juice today", "Choose whole fruit or water instead of cartons and bottles of juice.", "hydration", "medium", 40),
  challenge("hyd-15", "Buttermilk or coconut water, unsweetened", "Pick a traditional unsweetened cooler instead of a sweet bottled drink.", "hydration", "medium", 35),
  challenge("hyd-16", "About 2.5 liters of fluids", "Sip water, milk, or unsweet tea until you reach roughly two and a half liters.", "hydration", "medium", 40),
  challenge("hyd-17", "Only water, milk, or unsweet tea", "Keep drinks simple today: water, milk, or tea and coffee without sugar.", "hydration", "medium", 45),
  challenge("hyd-18", "Drink 10 glasses of water", "A stretch hydration day: ten glasses of water, spaced kindly.", "hydration", "stretch", 50),
  challenge("hyd-19", "Zero caffeine all day", "Skip tea, coffee, cola, and energy drinks from morning to night.", "hydration", "stretch", 50),
  challenge("hyd-20", "No sweetened beverages of any kind", "Water, unsweet tea, and plain milk only — no sugar in the glass.", "hydration", "stretch", 55),
  challenge("hyd-21", "Aim for 3 liters of water", "A generous water day: about three liters, sipped steadily.", "hydration", "stretch", 60),
  challenge("hyd-22", "Water at both ends of the day, 8+ glasses", "Start and finish with water, and reach at least eight glasses in between.", "hydration", "stretch", 50),
  challenge("hyd-23", "Replace every chai with a herbal infusion", "Keep the ritual of a warm cup, and brew it caffeine-free today.", "hydration", "stretch", 50),
  challenge("hyd-24", "No caffeine and no sugary drinks", "A clean-sips day: nothing caffeinated and nothing sweetened.", "hydration", "stretch", 60),
  challenge("hyd-25", "Hydrate every waking hour", "Take a few sips of water each hour you are awake.", "hydration", "stretch", 55),

  // Mindful Eating — 25
  challenge("eat-01", "Fruit or veggie with every meal", "Add a fruit or vegetable to breakfast, lunch, and dinner.", "mindful-eating", "easy", 30),
  challenge("eat-02", "Breakfast within 90 minutes of waking", "Give yourself a simple morning meal within an hour and a half of waking.", "mindful-eating", "easy", 25),
  challenge("eat-03", "Three deep breaths before each meal", "Pause, breathe, and begin eating only after three slow breaths.", "mindful-eating", "easy", 20),
  challenge("eat-04", "Phone away during one meal", "Eat at least one meal with the phone in another room.", "mindful-eating", "easy", 25),
  challenge("eat-05", "A handful of nuts or seeds", "Choose a small handful of nuts or seeds when you want a snack.", "mindful-eating", "easy", 20),
  challenge("eat-06", "Fruit when you want something sweet", "If a sweet craving arrives, answer it with fruit first.", "mindful-eating", "easy", 25),
  challenge("eat-07", "Eat slowly and stop at comfortable fullness", "Put the spoon down between bites and stop when you feel comfortably fed.", "mindful-eating", "easy", 25),
  challenge("eat-08", "Salad or sabzi with lunch", "Make sure lunch includes a vegetable dish or a simple salad.", "mindful-eating", "easy", 25),
  challenge("eat-09", "No snacking after 8:30 PM", "Finish eating by 8:30 PM and let the kitchen rest for the night.", "mindful-eating", "medium", 40),
  challenge("eat-10", "100% home-cooked meals", "Every meal today comes from a home kitchen, not a packet or takeaway.", "mindful-eating", "medium", 45),
  challenge("eat-11", "Half your plate vegetables", "At lunch and dinner, fill half the plate with vegetables.", "mindful-eating", "medium", 40),
  challenge("eat-12", "No fried snacks today", "Skip chips, pakoras, and other fried bites until tomorrow's drop.", "mindful-eating", "medium", 40),
  challenge("eat-13", "Pack or cook a homemade meal", "Prepare at least one meal yourself instead of ordering in.", "mindful-eating", "medium", 35),
  challenge("eat-14", "One screen-free meal", "Sit down for one meal with no TV, phone, or laptop.", "mindful-eating", "medium", 35),
  challenge("eat-15", "Fruit instead of dessert", "After dinner, choose fruit if you want something sweet.", "mindful-eating", "medium", 35),
  challenge("eat-16", "Cook with a little less oil", "Make today's cooking a touch lighter than your usual tadka or fry.", "mindful-eating", "medium", 40),
  challenge("eat-17", "Protein in every meal", "Include dal, paneer, eggs, curd, beans, fish, or another protein at each meal.", "mindful-eating", "medium", 40),
  challenge("eat-18", "Keep daily intake under 1,500 kcal", "Honor-system stretch: keep today's eating around or under 1,500 calories.", "mindful-eating", "stretch", 60),
  challenge("eat-19", "No added sugar today", "Skip sweets, sweet drinks, and extra sugar in tea or coffee.", "mindful-eating", "stretch", 55),
  challenge("eat-20", "Three home meals, no takeout", "Breakfast, lunch, and dinner all homemade, with no delivery.", "mindful-eating", "stretch", 50),
  challenge("eat-21", "Kitchen closed after 7:30 PM", "Finish dinner early and keep snacks and screens down after 7:30 PM.", "mindful-eating", "stretch", 50),
  challenge("eat-22", "Whole foods only today", "Choose foods close to their natural form: grains, dals, produce, dairy, eggs.", "mindful-eating", "stretch", 60),
  challenge("eat-23", "Plant-forward full day", "Build every meal around plants, with dairy or eggs if that is your usual.", "mindful-eating", "stretch", 50),
  challenge("eat-24", "No packaged snacks all day", "If you snack, make it fruit, nuts, or something cooked at home.", "mindful-eating", "stretch", 50),
  challenge("eat-25", "Plan tomorrow's meals tonight", "After a calm dinner, jot a simple plan for tomorrow's three meals.", "mindful-eating", "stretch", 50),

  // Rest & Mindfulness — 25
  challenge("rest-01", "Morning sunlight", "Step outside or sit by a window for a few minutes of morning light.", "rest", "easy", 25),
  challenge("rest-02", "5-minute gratitude note", "Write or say three things you are grateful for today.", "rest", "easy", 20),
  challenge("rest-03", "Make the bed and open a window", "Start the room fresh: smooth the bed and let in a little air.", "rest", "easy", 20),
  challenge("rest-04", "10-minute tidy that calms your space", "Clear one surface or corner so the room feels easier to be in.", "rest", "easy", 20),
  challenge("rest-05", "5 minutes of fresh air", "Step outside or onto a balcony and breathe without a screen.", "rest", "easy", 20),
  challenge("rest-06", "Write tomorrow's top 3 priorities", "Before bed, note the three things that would make tomorrow feel lighter.", "rest", "easy", 20),
  challenge("rest-07", "Call or message someone you love", "Reach out with a kind word to family or a friend.", "rest", "easy", 25),
  challenge("rest-08", "5-minute body scan before sleep", "Lie down and slowly notice each part of the body, from toes to forehead.", "rest", "easy", 25),
  challenge("rest-09", "10 minutes of deep breathing or pranayama", "Sit comfortably and practice slow breathing or simple pranayama.", "rest", "easy", 30),
  challenge("rest-10", "Sleep 7+ hours tonight", "Give yourself a real night of rest: seven hours or more.", "rest", "medium", 40),
  challenge("rest-11", "20-minute digital sunset", "Dim the screens and spend twenty minutes winding down.", "rest", "medium", 35),
  challenge("rest-12", "Lights out by 11 PM", "Be in bed with lights out by eleven, ready for sleep.", "rest", "medium", 40),
  challenge("rest-13", "15-minute guided meditation", "Follow a short guided meditation and stay with it to the end.", "rest", "medium", 35),
  challenge("rest-14", "No phone in the bedroom", "Charge the phone outside the bedroom and let the night stay quiet.", "rest", "medium", 40),
  challenge("rest-15", "30-minute hobby with no goal", "Spend half an hour on something enjoyable that is not productive work.", "rest", "medium", 35),
  challenge("rest-16", "Journal for 10 minutes", "Write freely for ten minutes about the day, without editing.", "rest", "medium", 35),
  challenge("rest-17", "20-minute rest without scrolling", "Lie down or sit quietly for twenty minutes with no feed and no inbox.", "rest", "medium", 35),
  challenge("rest-18", "1 hour screen-free before bed", "Put screens away a full hour before sleep and let the evening soften.", "rest", "stretch", 50),
  challenge("rest-19", "Sleep 8 hours tonight", "Protect a full eight hours of sleep as today's stretch goal.", "rest", "stretch", 50),
  challenge("rest-20", "Screen-free evening after 8 PM", "After eight, keep the rest of the night free of phones and TV.", "rest", "stretch", 55),
  challenge("rest-21", "20 minutes of pranayama and meditation", "Split twenty quiet minutes between breathwork and stillness.", "rest", "stretch", 50),
  challenge("rest-22", "Wake without snooze, then morning light", "Rise with the first alarm and step into daylight soon after.", "rest", "stretch", 50),
  challenge("rest-23", "2 hours screen-free before bed", "Give the last two hours of the day back to rest, reading, or conversation.", "rest", "stretch", 60),
  challenge("rest-24", "Full wind-down: stretch, breathe, read", "Close the day with a short stretch, a few minutes of breath, and a few pages.", "rest", "stretch", 55),
  challenge("rest-25", "Keep sleep and wake times steady", "Go to bed and wake within thirty minutes of your intended times.", "rest", "stretch", 50),
];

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
      item.pillar.includes(query)
    );
  });
}
