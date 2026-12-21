export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: "programs" | "nutrition" | "support" | "payment";
}

// Simple answers in plain English. Keep them true: change them if the offer changes.
export const faqData: FAQItem[] = [
  // Programs
  {
    id: "which-plan",
    question: "Which plan is right for me?",
    answer:
      "Want to lose fat? Pick Fat Loss Journey (8 weeks). Want more muscle? Pick Lean Muscle Build (8 weeks). Want strength and fitness for work and life? Pick Endurance Fitness (10 weeks). Not sure? Book the free 15-minute call and Vikram will tell you.",
    category: "programs",
  },
  {
    id: "shift-work",
    question: "I work long shifts or drive trucks. Will this work for me?",
    answer:
      "Yes. That is who these plans are made for. Your training and food plan is built around your work hours. Tell Vikram your shifts and he will plan around them.",
    category: "programs",
  },
  {
    id: "equipment-needed",
    question: "Do I need a gym?",
    answer:
      "A gym is best, but not a must. If you can't get to a gym, tell Vikram what you have (for example dumbbells or bands) and the plan will use that.",
    category: "programs",
  },
  {
    id: "beginner-friendly",
    question: "I am a beginner. Is that OK?",
    answer:
      "Yes. All plans work for all levels. You also get mistake-and-fix videos that show how to do each exercise the right way.",
    category: "programs",
  },
  {
    id: "online-or-in-person",
    question: "Is it online or in person?",
    answer:
      "The coaching plans are online, so you can live anywhere. 1-on-1 sessions can be online (video call) or in person in Brisbane.",
    category: "programs",
  },
  // Nutrition
  {
    id: "meal-plans",
    question: "Do I get a food plan?",
    answer:
      "Yes. Every plan has a food plan with your calories and macros, with meals that fit your shift. You can also get a free first-week diet plan before you join.",
    category: "nutrition",
  },
  {
    id: "dietary-restrictions",
    question: "I am vegetarian (or I don't eat some foods). Can I still join?",
    answer:
      "Yes. Tell Vikram what you eat and what you don't eat, and the food plan will fit it.",
    category: "nutrition",
  },
  {
    id: "supplements",
    question: "Do I need supplements?",
    answer:
      "No. Food comes first. Supplements are never a must.",
    category: "nutrition",
  },
  // Support
  {
    id: "check-in",
    question: "What happens at the weekly check-in?",
    answer:
      "Every week you and Vikram look at your progress (weight, waist, photos, how you feel) and fix any problems: weight not moving, hunger, cravings, low energy at work. Then he changes your plan if needed.",
    category: "support",
  },
  {
    id: "questions",
    question: "What if I have a question during the week?",
    answer:
      "Send your questions during the week. Vikram clears every doubt on the weekend.",
    category: "support",
  },
  {
    id: "one-on-one",
    question: "Can I train 1-on-1 with Vikram?",
    answer:
      "Yes. A 45-minute session is $59, or 10 sessions for $550. Online (video call) or in person in Brisbane. Money you spend on sessions in the last 30 days comes off a coaching plan if you join one.",
    category: "support",
  },
  // Payment
  {
    id: "price",
    question: "How much does it cost?",
    answer:
      "Fat Loss Journey and Lean Muscle Build are A$269 for 8 weeks (about $34 a week). Endurance Fitness is A$330 for 10 weeks (about $33 a week). You pay once. There is no lock-in contract.",
    category: "payment",
  },
  {
    id: "payment-methods",
    question: "How do I pay?",
    answer:
      "You pay by card on a secure Stripe checkout. We never see or keep your card number.",
    category: "payment",
  },
  {
    id: "refund-policy",
    question: "What if it doesn't work for me?",
    answer:
      "Do-the-work guarantee: follow the plan and do your weekly check-ins for 4 weeks. If you see no change, tell us and get your money back. This is extra to your rights under Australian Consumer Law, which always apply.",
    category: "payment",
  },
  {
    id: "after-plan",
    question: "What happens when my plan ends?",
    answer:
      "If you want to keep going, you can join another plan or book 1-on-1 sessions with Vikram.",
    category: "payment",
  },
];

export function getFAQByCategory(category: FAQItem["category"]): FAQItem[] {
  return faqData.filter((faq) => faq.category === category);
}

export function searchFAQ(query: string): FAQItem[] {
  const lowerQuery = query.toLowerCase();
  return faqData.filter(
    (faq) =>
      faq.question.toLowerCase().includes(lowerQuery) ||
      faq.answer.toLowerCase().includes(lowerQuery)
  );
}
