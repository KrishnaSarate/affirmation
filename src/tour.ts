import type { TourDefinition } from "guideway";

export const tours: TourDefinition[] = [
  {
    id: "welcome",
    showOnce: true,
    steps: [
      {
        id: "topics",
        title: "Pick a topic",
        body: "Choose Confidence, Calm, or Motivation to filter affirmations.",
        cutout: { shape: "rounded", padding: 10, radius: 20 },
        placement: "bottom",
      },
      {
        id: "deck",
        title: "Swipe the card",
        body: "Swipe any direction left, right, up, or down to see the next affirmation.",
        cutout: { shape: "rounded", padding: 6, radius: 28 },
        placement: "bottom",
      },
      {
        id: "actions",
        title: "Quick controls",
        body: "Go back, save a favorite, or jump to the next card with these buttons.",
        cutout: { shape: "pill", padding: 10 },
        placement: "top",
      },
      {
        id: "view-toggle",
        title: "List or swipe",
        body: "Tap here to switch between swipe cards and a 2-column list view.",
        cutout: { shape: "rounded", padding: 8, radius: 12 },
        placement: "bottom",
      },
    ],
  },
];
