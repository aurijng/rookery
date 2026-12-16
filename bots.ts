// Each bot maps to a real Stockfish setting: "Skill Level" (0-20), search depth and think time.
export const BOTS = [
  { id: "beginner", name: "Pip", skill: 0, depth: 1, ms: 150, elo: 400 },
  { id: "easy", name: "Bishop Bea", skill: 3, depth: 3, ms: 300, elo: 800 },
  { id: "intermediate", name: "Marlow", skill: 8, depth: 6, ms: 500, elo: 1200 },
  { id: "advanced", name: "Dr. Castle", skill: 13, depth: 10, ms: 800, elo: 1700 },
  { id: "expert", name: "Zugzwang", skill: 17, depth: 14, ms: 1200, elo: 2100 },
  { id: "master", name: "Full strength", skill: 20, depth: 18, ms: 2000, elo: 2600 },
] as const;
export type Bot = (typeof BOTS)[number];
