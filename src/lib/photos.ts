/**
 * Demo photography from Pexels (free for commercial use, no attribution required:
 * https://www.pexels.com/license/). Loaded straight from the Pexels CDN at the size needed.
 * Replace with 10 Bitz's own photos before launch.
 */
export const px = (id: string, w: number, h?: number) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}${h ? `&h=${h}&fit=crop` : ""}`;

/** Portraits, keyed by the initials used across the demo. */
export const PEOPLE: Record<string, string> = {
  EN: "5955103", // Eric Nshimiyimana, video editor
  AU: "5621942", // Aline Uwimana, office trainer
  PH: "4797689", // Patrick Habimana, online seller
  CM: "38500516", // Claudine Mukamana, tailor
  DI: "1181299", // Divine Ishimwe, colourist
  JN: "6077664", // Jean-Baptiste Niyonzima, business coach
  UM: "27612777", // Uwase Mutoni, the learner
  GI: "13422861", // Grace Iradukunda, classmate
};

/** One cover photo per course. */
export const COURSE_PHOTOS: Record<string, string> = {
  "edit-your-first-video": "8102677",
  "excel-and-canva": "3869652",
  "sell-on-whatsapp": "36039251",
  "tailoring-side-business": "20853656",
  "colour-grading-basics": "8102686",
  "pricing-your-work": "31653080",
};

export const SCENES = {
  hero: "5428001", // a young woman learning on her phone
  studio: "2330137", // an editing desk: lesson video
  cafe: "32477657", // a café in Accra: the student's edit
  barista: "13735849",
  kigali: "36470605", // Kigali's hills: profile cover
  posterWall: "5736435",
  posterCafe: "34599112",
  baskets: ["38483283", "31653080", "13833730", "32879941"],
};
