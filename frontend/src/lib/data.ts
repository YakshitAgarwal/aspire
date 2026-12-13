import { APY } from "./config";

// Sample creators for the preview build. Names, stories and amounts are fictional.
export type Category = "music" | "sport" | "art" | "dance" | "writing";
export type Tone = "moss" | "berry" | "lake" | "marigold";

export type Creator = {
  id: string;
  name: string;
  craft: string;
  category: Category;
  location: string;
  tone: Tone;
  short: string;
  story: string;
  usedFor: string[];
  updates: { date: string; text: string }[];
  monthlyGoal: number;
  totalStaked: number;
  stakers: number;
};

export const categories: { id: Category; label: string }[] = [
  { id: "music", label: "Music" },
  { id: "sport", label: "Sport" },
  { id: "art", label: "Art" },
  { id: "dance", label: "Dance" },
  { id: "writing", label: "Writing" },
];

export const creators: Creator[] = [
  {
    id: "maya-okafor",
    name: "Maya Okafor",
    craft: "400m sprinter",
    category: "sport",
    location: "Ibadan, Nigeria",
    tone: "moss",
    short: "Trains at dawn on a public track and is chasing her first national final.",
    story:
      "Maya ran her first 400m in borrowed spikes. Two years later she is a hundredth of a second from the national final qualifying mark, still training before her shift at a pharmacy. Coaching fees and travel to meets are what keep her from training full time.",
    usedFor: ["Weekly coaching sessions", "Travel and entry fees for regional meets", "Physio and recovery"],
    updates: [
      { date: "Nov 2026", text: "Ran a personal best of 53.41 at the Oyo State Games." },
      { date: "Sep 2026", text: "Moved to a coach-led programme, three sessions a week." },
      { date: "Jun 2026", text: "Joined Aspire. Her first month of coaching was paid by yield." },
    ],
    monthlyGoal: 900,
    totalStaked: 168000,
    stakers: 241,
  },
  {
    id: "tomas-ferreira",
    name: "Tomás Ferreira",
    craft: "Singer-songwriter",
    category: "music",
    location: "Porto, Portugal",
    tone: "berry",
    short: "Writes quiet folk songs in two languages and records them in a spare room.",
    story:
      "Tomás plays small cafés and house concerts across northern Portugal. His first EP was recorded on a phone. Studio time is the gap between where his songs are and where they could be.",
    usedFor: ["Studio hours for a debut album", "Mixing and mastering", "A van share for a northern tour"],
    updates: [
      { date: "Oct 2026", text: "Finished writing nine songs for the debut album." },
      { date: "Aug 2026", text: "Played a 40-date summer of house concerts." },
    ],
    monthlyGoal: 600,
    totalStaked: 82000,
    stakers: 118,
  },
  {
    id: "anjali-rao",
    name: "Anjali Rao",
    craft: "Kathak dancer",
    category: "dance",
    location: "Pune, India",
    tone: "marigold",
    short: "Teaches children by day and is building her first full-length solo performance.",
    story:
      "Anjali trained for twelve years under a guru who no longer takes new students. She now teaches a free weekend class and is choreographing a solo piece that blends traditional Kathak with contemporary movement.",
    usedFor: ["Rehearsal studio rent", "Live musicians for the premiere", "Costume making"],
    updates: [
      { date: "Nov 2026", text: "Premiere date set for March at a Pune arts centre." },
      { date: "Jul 2026", text: "Her weekend class reached 30 students." },
    ],
    monthlyGoal: 450,
    totalStaked: 96000,
    stakers: 163,
  },
  {
    id: "jonah-whitfield",
    name: "Jonah Whitfield",
    craft: "Para-cyclist",
    category: "sport",
    location: "Leeds, United Kingdom",
    tone: "lake",
    short: "Racing on a borrowed bike while saving for the one that fits him.",
    story:
      "Jonah took up cycling in rehab and was racing within a year. A race-ready handcycle, set up for his body, costs more than he earns in a year. Until then he rides a shared one and trains around other people's schedules.",
    usedFor: ["A custom-fitted racing handcycle", "Entry fees for national series", "Mechanic and maintenance"],
    updates: [
      { date: "Dec 2026", text: "Third place in his category at the Yorkshire series." },
      { date: "Sep 2026", text: "Frame measurements taken for the custom bike." },
    ],
    monthlyGoal: 1100,
    totalStaked: 120000,
    stakers: 177,
  },
  {
    id: "sela-tuipulotu",
    name: "Sela Tuipulotu",
    craft: "Mural painter",
    category: "art",
    location: "Auckland, New Zealand",
    tone: "berry",
    short: "Paints stories from her family's islands onto the walls of her neighbourhood.",
    story:
      "Sela's murals cover bus shelters, school walls and one very tall laundromat. Paint, scaffolding and permits are paid out of pocket. She wants to take on a larger commission without going into debt to do it.",
    usedFor: ["Paint and materials", "Scaffold hire", "Permits for larger walls"],
    updates: [
      { date: "Oct 2026", text: "Finished a 12-metre mural at Mangere Central School." },
      { date: "Jul 2026", text: "Applied for her first council commission." },
    ],
    monthlyGoal: 500,
    totalStaked: 40000,
    stakers: 64,
  },
  {
    id: "ines-calderon",
    name: "Inés Calderón",
    craft: "Poet and zine maker",
    category: "writing",
    location: "Medellín, Colombia",
    tone: "moss",
    short: "Prints small poetry zines and leaves them in cafés, buses and laundromats.",
    story:
      "Inés has hand-stapled over 4,000 zines. Her first collection is ready; a small print run and a proper launch are not. Each month of yield covers printing for another round of free copies.",
    usedFor: ["Printing a first collection", "Free community zine runs", "Launch event costs"],
    updates: [
      { date: "Nov 2026", text: "Third zine run delivered to 14 cafés across the city." },
      { date: "Aug 2026", text: "Manuscript for her first collection completed." },
    ],
    monthlyGoal: 300,
    totalStaked: 71000,
    stakers: 132,
  },
  {
    id: "kenji-arai",
    name: "Kenji Arai",
    craft: "Lightweight boxer",
    category: "sport",
    location: "Osaka, Japan",
    tone: "lake",
    short: "Unbeaten in six amateur bouts and working nights to afford his gym.",
    story:
      "Kenji trains twice a day around a night job at a convenience store. A full-time gym membership and nutrition plan would let him step up to semi-pro. Everything else is already in place except the time.",
    usedFor: ["Full-time gym membership", "Nutrition plan", "Sparring camp travel"],
    updates: [
      { date: "Nov 2026", text: "Won his sixth bout by decision." },
      { date: "Aug 2026", text: "Cut his night shifts to four a week." },
    ],
    monthlyGoal: 800,
    totalStaked: 54000,
    stakers: 79,
  },
  {
    id: "rohan-mehta",
    name: "Rohan Mehta",
    craft: "Electronic producer",
    category: "music",
    location: "Bengaluru, India",
    tone: "marigold",
    short: "Layers field recordings from city streets into slow, warm electronic music.",
    story:
      "Rohan records the sounds of his city, from temple bells to metro announcements, and turns them into ambient tracks. A better microphone and a month of focused studio time would finish the album he has been sketching for two years.",
    usedFor: ["A field recorder and microphones", "Studio time for the album", "Vinyl pressing"],
    updates: [
      { date: "Oct 2026", text: "Released a single that reached 20,000 listens." },
      { date: "Jun 2026", text: "Recorded 40 hours of field audio across the city." },
    ],
    monthlyGoal: 550,
    totalStaked: 110000,
    stakers: 156,
  },
];

export function getCreator(id: string) {
  return creators.find((c) => c.id === id);
}

export function monthlyYield(c: Creator) {
  return (c.totalStaked * APY) / 12;
}

export function fundedShare(c: Creator) {
  return Math.min(1, monthlyYield(c) / c.monthlyGoal);
}

export const faqs = [
  {
    q: "Can I really get all my money back?",
    a: "Yes. Your deposit stays in the vault as your principal, and you can withdraw all of it at any time. Only the interest it earns is sent to your creator.",
  },
  {
    q: "Where does the yield come from?",
    a: "Your deposit sits in a lending vault that earns interest. Aspire sends that interest to the creator you chose. The rate changes with the market, so the monthly amount does too.",
  },
  {
    q: "What if the yield rate drops?",
    a: "Your creator receives less that month. Your principal is unaffected, and you can withdraw or move to another creator whenever you like.",
  },
  {
    q: "Is there any risk at all?",
    a: "No-loss means Aspire never spends your principal. It does not mean zero risk. Like any onchain product, the vault contract could contain bugs, and the stablecoin you stake could lose its peg. Stake an amount you are comfortable holding in a stablecoin vault.",
  },
  {
    q: "Do I pay fees to stake or withdraw?",
    a: "Aspire takes no fee in this preview. You pay only the network fee your wallet charges for a transaction.",
  },
  {
    q: "How do creators join?",
    a: "Creators apply with their story, what the funds will cover and a wallet address. We review each application by hand before it appears in Explore.",
  },
];
