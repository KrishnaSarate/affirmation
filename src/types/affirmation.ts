export type Topic = "Confidence" | "Calm" | "Motivation";

export type Affirmation = {
  id: string;
  topic: Topic;
  text: string;
};

export type ViewMode = "swipe" | "list";

export const TOPICS: Topic[] = ["Confidence", "Calm", "Motivation"];
