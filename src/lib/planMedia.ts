// Photos and videos for the plan cards and plan pages.
// Leave a value as "" (or []) until you upload the file. Empty ones are hidden.
// Put files in public/ (for example public/clips/fat-loss.mp4 is written "/clips/fat-loss.mp4").

// true = show prices on the plan cards and the plan page price box.
// false = blur them (the full price still shows in the "Complete your purchase" window and at checkout).
export const SHOW_PRICES = false;

// Short looping clip that plays behind each plan card on the home page.
// Best: a 3-6 second muted .mp4 under 1 MB. A .gif also works.
export const CARD_CLIPS: Record<string, string> = {
  "muscle-strength": "",
  "fat-loss-challenge": "",
  "functional-training": "",
};

// Before/after photos of REAL clients who said OK (Australian Consumer Law).
// Up to 3 per plan. Example:
// { name: "Raj S.", before: "/results/raj-before.jpg", after: "/results/raj-after.jpg", review: "Lost 6 kg in 8 weeks..." }
export interface BeforeAfter {
  name: string;
  before: string;
  after: string;
  review?: string;
}

export const BEFORE_AFTER: Record<string, BeforeAfter[]> = {
  "muscle-strength": [],
  "fat-loss-challenge": [],
  "functional-training": [],
};

// Video shown in the "Complete your purchase" window (.mp4 path or a YouTube link).
export const PLAN_VIDEOS: Record<string, string> = {
  "muscle-strength": "",
  "fat-loss-challenge": "",
  "functional-training": "",
};

// Always 3 photo boxes on the plan page. Missing ones show as a template until you add photos.
export function beforeAfterSlots(programId: string): BeforeAfter[] {
  const real = (BEFORE_AFTER[programId] || []).slice(0, 3);
  const slots = [...real];
  while (slots.length < 3) slots.push({ name: `Client ${slots.length + 1}`, before: "", after: "" });
  return slots;
}
