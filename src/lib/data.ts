/**
 * Sample data for the investor demo. Nothing here is real.
 * Change the placeholders in DEMO_CONFIG when the client confirms them.
 */

export const DEMO_CONFIG = {
  /** Placeholder until 10 Bitz sets the monthly price. */
  priceRwf: 5000,
  paymentMethods: ["MTN MoMo", "Airtel Money", "Visa / Mastercard"],
  learner: { name: "Uwase Mutoni", firstName: "Uwase", initials: "UM", username: "uwase", role: "Video editor", city: "Kigali, Rwanda", since: "March 2027" },
};

export const formatRwf = (n: number) => `${n.toLocaleString("en-GB")} RWF`;

export type Category = "Digital" | "Creative" | "Business" | "Trades";
export const CATEGORIES: Category[] = ["Digital", "Creative", "Business", "Trades"];

export type Teacher = { id: string; name: string; initials: string; title: string };
export const TEACHERS: Record<string, Teacher> = {
  eric: { id: "eric", name: "Eric Habimana", initials: "EH", title: "Video editor, Kigali" },
  aline: { id: "aline", name: "Aline Uwase", initials: "AU", title: "Office trainer, Huye" },
  patrick: { id: "patrick", name: "Patrick Nshuti", initials: "PN", title: "Online seller, Kigali" },
  claudine: { id: "claudine", name: "Claudine Mukamana", initials: "CM", title: "Tailor, Musanze" },
  divine: { id: "divine", name: "Divine Ingabire", initials: "DI", title: "Colourist, Kigali" },
  jb: { id: "jb", name: "Jean Bosco Niyonzima", initials: "JN", title: "Freelance consultant, Rubavu" },
};

export type Lesson = { id: number; title: string; minutes: number };
export type Module = { title: string; lessons: Lesson[] };
export type Course = {
  slug: string;
  title: string;
  category: Category;
  level: "Beginner" | "Intermediate" | "New";
  teacher: string;
  languages: string;
  modules: Module[];
  blurb: string;
  progress: number; // lessons done
  tone: "yellow" | "sage" | "navy" | "green";
};

const mods = (titles: string[][], mins: number[]): Module[] => {
  let id = 0;
  return titles.map(([title, ...lessons]) => ({
    title,
    lessons: lessons.map((t) => ({ id: ++id, title: t, minutes: mins[(id - 1) % mins.length] })),
  }));
};

export const COURSES: Course[] = [
  {
    slug: "edit-your-first-video",
    title: "Edit your first video",
    category: "Creative",
    level: "Beginner",
    teacher: "eric",
    languages: "Kinyarwanda, English",
    blurb: "Cut, colour and export short videos that small businesses will pay for.",
    progress: 2,
    tone: "yellow",
    modules: mods(
      [
        ["Module 1 · The basics", "Welcome and setup", "Importing your footage", "Cutting on the beat", "Transitions that work"],
        ["Module 2 · Make it look good", "Colour basics", "Titles and text", "Sound and music"],
        ["Module 3 · Ship it", "Exporting for social media", "Working with clients", "Final project brief", "Share your edit"],
      ],
      [8, 10, 12, 11, 14, 9, 13, 10, 12, 7, 6],
    ),
  },
  {
    slug: "excel-and-canva",
    title: "Excel and Canva for the office",
    category: "Digital",
    level: "Beginner",
    teacher: "aline",
    languages: "Kinyarwanda, English",
    blurb: "The spreadsheet and design skills office jobs ask for.",
    progress: 6,
    tone: "sage",
    modules: mods(
      [
        ["Module 1 · Excel basics", "Your first spreadsheet", "Formulas that save time", "Sorting and filters", "Charts"],
        ["Module 2 · Excel at work", "Budgets and invoices", "Pivot tables", "Sharing files"],
        ["Module 3 · Canva", "Posters and flyers", "Social media posts", "Presentations", "Your office portfolio"],
      ],
      [9, 11, 10, 12, 8, 13],
    ),
  },
  {
    slug: "sell-on-whatsapp",
    title: "Sell on WhatsApp and Instagram",
    category: "Business",
    level: "Beginner",
    teacher: "patrick",
    languages: "Kinyarwanda",
    blurb: "Photograph, price and sell your products to customers on their phones.",
    progress: 0,
    tone: "sage",
    modules: mods(
      [
        ["Module 1 · Set up shop", "WhatsApp Business", "Your product catalogue", "Product photos with a phone"],
        ["Module 2 · Find customers", "Instagram posts that sell", "Status updates", "Replying fast"],
        ["Module 3 · Get paid", "Pricing", "Taking payments", "Delivery and returns"],
      ],
      [7, 9, 11, 10],
    ),
  },
  {
    slug: "tailoring-side-business",
    title: "Start a tailoring side business",
    category: "Trades",
    level: "New",
    teacher: "claudine",
    languages: "Kinyarwanda",
    blurb: "From your first measurements to your first paying customer.",
    progress: 0,
    tone: "sage",
    modules: mods(
      [
        ["Module 1 · Tools and fabric", "Your sewing kit", "Choosing fabric", "Taking measurements"],
        ["Module 2 · Make it", "Patterns", "Your first skirt", "Shirts and collars", "Kitenge styles"],
        ["Module 3 · Sell it", "Pricing your work", "Finding customers", "Keeping records"],
      ],
      [12, 14, 10, 15],
    ),
  },
  {
    slug: "colour-grading-basics",
    title: "Colour grading basics",
    category: "Creative",
    level: "Intermediate",
    teacher: "divine",
    languages: "English",
    blurb: "Make skin tones look right and give every edit a consistent look.",
    progress: 0,
    tone: "sage",
    modules: mods(
      [
        ["Module 1 · Seeing colour", "How cameras see colour", "Scopes", "White balance", "Exposure"],
        ["Module 2 · Grading", "Skin tones", "Matching shots", "Creating a look", "LUTs"],
        ["Module 3 · Delivery", "Grading for phones", "Client notes", "Final grade"],
      ],
      [10, 12, 9],
    ),
  },
  {
    slug: "pricing-your-work",
    title: "Pricing your work",
    category: "Business",
    level: "Beginner",
    teacher: "jb",
    languages: "Kinyarwanda, English",
    blurb: "Work out what to charge, write a quote and get paid on time.",
    progress: 0,
    tone: "sage",
    modules: mods(
      [
        ["Module 1 · Your costs", "What your time is worth", "Materials and tools", "Hidden costs"],
        ["Module 2 · Your price", "Market rates in Rwanda", "Packages", "Writing a quote"],
        ["Module 3 · Getting paid", "Deposits", "Invoices", "Chasing late payments"],
      ],
      [8, 10, 9],
    ),
  },
];

export const courseBySlug = (slug: string) => COURSES.find((c) => c.slug === slug);
export const lessonCount = (c: Course) => c.modules.reduce((n, m) => n + m.lessons.length, 0);

export type Path = { slug: string; goal: string; category: Category; courses: string[]; lessons: number; tone: "green" | "yellow" | "navy" | "white" };
export const PATHS: Path[] = [
  { slug: "video-editor", goal: "Become a video editor", category: "Creative", courses: ["edit-your-first-video", "colour-grading-basics", "pricing-your-work"], lessons: 32, tone: "green" },
  { slug: "sell-online", goal: "Start selling online", category: "Business", courses: ["sell-on-whatsapp", "pricing-your-work", "excel-and-canva"], lessons: 28, tone: "yellow" },
  { slug: "office-job", goal: "Get an office job", category: "Digital", courses: ["excel-and-canva", "pricing-your-work", "sell-on-whatsapp", "edit-your-first-video"], lessons: 40, tone: "navy" },
  { slug: "side-business", goal: "Start a side business", category: "Trades", courses: ["tailoring-side-business", "pricing-your-work", "sell-on-whatsapp"], lessons: 26, tone: "white" },
];

/** The detailed lesson used across the demo (lesson 3 of the video course). */
export const LESSON_DETAIL = {
  overview:
    "Learn to find the beat in a music track and place your cuts on it, so your edit feels alive. We'll mark beats on the timeline, cut a short sequence, and fix the cuts that land early or late.",
  bullets: ["Spotting the beat by ear and on the waveform", "Adding markers on the timeline", "Cutting on the beat vs. just before it"],
  files: [
    { name: "Practice footage", meta: "ZIP · 420 MB" },
    { name: "Music track", meta: "WAV · 38 MB" },
    { name: "Shortcut cheat sheet", meta: "PDF · 1.2 MB" },
  ],
  chapters: [
    { at: 0, label: "Intro" },
    { at: 150, label: "Finding the beat" },
    { at: 420, label: "Markers" },
    { at: 600, label: "Cutting" },
  ],
  duration: 750, // 12:30
  quizAt: 258, // the surprise quiz pops up at 4:18
  task: {
    title: "Cut a 30-second clip on the beat",
    body: "Use the practice footage and music track. Upload your edit and your teacher and classmates will comment on the exact frames that need work.",
  },
  questions: [
    { who: "Jean Paul K.", initials: "JK", text: "Which program should I use if my laptop is slow?", answers: 3 },
    { who: "Grace I.", initials: "GI", text: "Do I cut on the kick drum or the snare?", answers: 5 },
    { who: "Moses N.", initials: "MN", text: "Can I follow this lesson on my phone with CapCut?", answers: 4 },
  ],
};

export const QUIZ = [
  {
    q: "Where should your cut land so it feels on the beat?",
    options: ["Exactly on the beat marker", "A frame or two before the beat", "Halfway between two beats", "Wherever the clip happens to end"],
    correct: 1,
    explain: "Our eyes take a moment to register a new shot, so cutting a frame or two early makes the change feel like it lands on the beat.",
    rewatch: "06:40",
  },
  {
    q: "What is the quickest way to mark beats while the music plays?",
    options: ["Write the times on paper", "Tap the marker key on each beat", "Guess from the waveform", "Ask the client"],
    correct: 1,
    explain: "Tapping the marker key as the music plays drops a marker on every beat, and you can tidy them up afterwards.",
    rewatch: "07:05",
  },
  {
    q: "A cut feels late. What do you do?",
    options: ["Move it later", "Add a transition", "Move it a few frames earlier", "Speed up the music"],
    correct: 2,
    explain: "Late cuts are fixed by trimming a few frames earlier, the same fix as comment 1 in the feedback example.",
    rewatch: "09:12",
  },
];

export type FeedbackComment = {
  id: number;
  author: string;
  initials: string;
  role: "Teacher" | "Classmate";
  frame: number;
  text: string;
  resolved: boolean;
  x: number; // pin position, % of the frame
  y: number;
  replies?: { author: string; text: string }[];
};

export const FPS = 24;
export const FEEDBACK = {
  task: "Task 2 · Version 1",
  title: "Assemble a 20-second intro",
  totalFrames: 480,
  summary: "Strong start. The shot order works. Fix the timing on the drop and the colour shift, then send version 2.",
  comments: [
    { id: 1, author: "Eric Habimana", initials: "EH", role: "Teacher", frame: 97, text: "Cut 4 frames earlier so the drop lands on the clap.", resolved: false, x: 56, y: 38 },
    { id: 2, author: "Eric Habimana", initials: "EH", role: "Teacher", frame: 264, text: "Skin tones lean green here. Pull the tint toward magenta.", resolved: false, x: 38, y: 46 },
    {
      id: 3,
      author: "Kevin Mugisha",
      initials: "KM",
      role: "Classmate",
      frame: 384,
      text: "Love this transition! Maybe hold the logo a bit longer.",
      resolved: true,
      x: 64,
      y: 58,
      replies: [{ author: "Uwase Mutoni", text: "Thanks! Held it for 12 more frames." }],
    },
  ] as FeedbackComment[],
};

export const fmtTime = (s: number) => `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
export const frameToTime = (f: number) => {
  const s = Math.floor(f / FPS);
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
};

export type Block =
  | { id: string; kind: "video"; name: string; tone: "navy" | "yellow" | "sage" | "green"; src?: string }
  | { id: string; kind: "image"; name: string; tone: "navy" | "yellow" | "sage" | "green"; src?: string }
  | { id: string; kind: "pdf"; name: string; pages: number; src?: string }
  | { id: string; kind: "text"; text: string }
  | { id: string; kind: "pair"; names: [string, string] };

export type Project = {
  slug: string;
  title: string;
  type: "Video" | "Image" | "PDF" | "Images";
  status: "Published" | "Draft";
  tone: "navy" | "yellow" | "sage" | "green";
  category: string;
  tags: string[];
  madeIn?: string;
  views: number;
  appreciations: number;
  blocks: Block[];
  cover?: string;
  allowComments?: boolean;
  allowPdfDownload?: boolean;
};

export const PROJECTS: Project[] = [
  {
    slug: "kigali-cafe-intro",
    title: "Intro sequence for a Kigali café",
    type: "Video",
    status: "Published",
    tone: "navy",
    category: "Video editing",
    tags: ["Cutting to music", "Colour"],
    madeIn: "Edit your first video · Task 2",
    views: 214,
    appreciations: 37,
    blocks: [
      { id: "b1", kind: "video", name: "final-cut-v2.mp4", tone: "navy" },
      { id: "b2", kind: "text", text: "A 20-second intro for a small café in Kigali, cut to the beat of the music. Version two fixed the timing on the drop and warmed up the skin tones." },
      { id: "b3", kind: "image", name: "poster-still.png", tone: "yellow" },
      { id: "b4", kind: "pair", names: ["frame-0-11-v1.jpeg", "frame-0-11-v2.jpeg"] },
      { id: "b5", kind: "pdf", name: "shot-list.pdf", pages: 2 },
      { id: "b6", kind: "video", name: "behind-the-scenes.mov", tone: "navy" },
    ],
  },
  {
    slug: "cafe-opening-poster",
    title: "Café opening poster",
    type: "Image",
    status: "Published",
    tone: "yellow",
    category: "Graphic design",
    tags: ["Canva", "Print"],
    madeIn: "Excel and Canva for the office · Task 5",
    views: 96,
    appreciations: 18,
    blocks: [
      { id: "c1", kind: "image", name: "poster-final.png", tone: "yellow" },
      { id: "c2", kind: "text", text: "An A3 poster for the café's opening weekend, designed in Canva and printed at a shop in Nyabugogo." },
      { id: "c3", kind: "image", name: "poster-on-wall.jpeg", tone: "sage" },
    ],
  },
  {
    slug: "shop-sales-tracker",
    title: "Shop sales tracker",
    type: "PDF",
    status: "Published",
    tone: "sage",
    category: "Spreadsheets",
    tags: ["Excel", "Pivot tables"],
    madeIn: "Excel and Canva for the office · Task 7",
    views: 71,
    appreciations: 12,
    blocks: [
      { id: "d1", kind: "text", text: "A monthly sales tracker for my aunt's shop in Kimironko, with a pivot table that shows the best-selling items each week." },
      { id: "d2", kind: "pdf", name: "sales-tracker.pdf", pages: 3 },
    ],
  },
  {
    slug: "instagram-product-post",
    title: "Instagram product post",
    type: "Images",
    status: "Draft",
    tone: "green",
    category: "Social media",
    tags: ["Instagram"],
    views: 0,
    appreciations: 0,
    blocks: [{ id: "e1", kind: "image", name: "post-1.png", tone: "green" }],
  },
];

export const projectBySlug = (slug: string) => PROJECTS.find((p) => p.slug === slug);

/** Deterministic activity grid for the profile (52 weeks x 7 days). */
export function activityGrid(): number[][] {
  let seed = 7;
  const rand = () => {
    seed = (seed * 9301 + 49297) % 233280;
    return seed / 233280;
  };
  const weeks: number[][] = [];
  for (let w = 0; w < 52; w++) {
    const week: number[] = [];
    for (let d = 0; d < 7; d++) {
      const busy = w > 12 ? 0.62 : 0.35;
      const r = rand();
      week.push(r > busy ? 0 : r < busy * 0.15 ? 4 : r < busy * 0.35 ? 3 : r < busy * 0.65 ? 2 : 1);
    }
    weeks.push(week);
  }
  return weeks;
}
