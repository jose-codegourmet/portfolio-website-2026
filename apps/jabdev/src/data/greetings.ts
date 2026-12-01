import type { Expression } from "@/components/chrome/RiveWave";

/** Bubble lines and the face each one gets (null = the default smile). */
export const GREETINGS: [text: string, face: Expression | null][] = [
  ["Hi there!", null],
  ["Kamusta!", "wink"],
  ["Wassup bro", "smirk"],
  ["Let's make sh*t happen", "lockedin"],
  ["Let's lock in", "lockedin"],
  ["No cap, let's build", "smirk"],
  ["Say less", "smirk"],
  ["We're so back", "laugh"],
  ["Let him cook", "playful"],
  ["It's giving shipped", "wink"],
  ["Tara, build tayo!", "laugh"],
  ["Lowkey ready to ship", "playful"],
  ["Main character energy", "wink"],
  ["Vibe check: passed", "surprised"],
  ["Bet. What are we building?", "surprised"],
  ["Ship it, bestie", "playful"],
  ["Touch grass later, code now", "lockedin"],
  ["Ano na? Let's go!", "surprised"],
];

/** A random greeting, never the same one twice in a row. */
export const nextGreeting = (cur: { n: number; i: number }) => {
  let i = cur.i;
  while (i === cur.i) i = Math.floor(Math.random() * GREETINGS.length);
  return { n: cur.n + 1, i };
};
