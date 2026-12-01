/** Interface text as written in the Figma file. */
const STRINGS = {
  courses: "Courses",
  paths: "Paths",
  teach: "Teach on e-kosi",
  pricing: "Pricing",
  start: "Tangira kwiga",
  myCourses: "My courses",
  explore: "Explore",
  portfolio: "My portfolio",
  search: "Search courses",
  exploreAll: "Explore all courses",
  hello: "Muraho",
  pickUp: "Pick up where you left off.",
  resume: "Resume lesson",
} as const;

export const t = (k: keyof typeof STRINGS) => STRINGS[k];
