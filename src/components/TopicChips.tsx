import type { Ref } from "react";
import { Pressable, Text, View } from "react-native";

import { TOPICS, type Topic } from "@/types/affirmation";

type TopicChipsProps = {
  selected: Topic;
  onSelect: (topic: Topic) => void;
  tourRef?: Ref<View>;
};

export function TopicChips({ selected, onSelect, tourRef }: TopicChipsProps) {
  return (
    <View ref={tourRef as never} className="flex-row flex-wrap gap-2 px-5">
      {TOPICS.map((topic) => {
        const active = topic === selected;
        return (
          <Pressable
            key={topic}
            onPress={() => onSelect(topic)}
            className={`rounded-full px-3.5 py-2.5 ${
              active ? "bg-ink" : "bg-soft"
            }`}
          >
            <Text
              className={`font-medium text-[13px] ${
                active ? "text-cream" : "text-ink-mute"
              }`}
            >
              {topic}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}
