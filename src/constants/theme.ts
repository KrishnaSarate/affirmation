/** Soft Instagram-like warm blush / peach glow */
export const GRADIENT = ["#FFF7F2", "#FFE4EC", "#FFD0E0"] as const;

export const colors = {
  ink: "#2A1F24",
  mute: "#8A6F78",
  heart: "#E11D48",
  cream: "#FFFFFF",
  cardBorder: "rgba(42,31,36,0.1)",
} as const;

export const deck = {
  cardGap: 16,
  stackSize: 3,
  stackSeparation: 14,
  stackScale: 5,
} as const;

export const stackPeek =
  (deck.stackSize - 1) * deck.stackSeparation + 4;
