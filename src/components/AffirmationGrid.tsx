import Ionicons from "@expo/vector-icons/Ionicons";
import { Pressable, ScrollView, Text, View } from "react-native";

import { colors } from "@/constants/theme";
import type { Affirmation } from "@/types/affirmation";

type AffirmationGridProps = {
  cards: Affirmation[];
  isFavorite: (id: string) => boolean;
  onToggleFavorite: (id: string) => void;
};

export function AffirmationGrid({
  cards,
  isFavorite,
  onToggleFavorite,
}: AffirmationGridProps) {
  return (
    <ScrollView
      className="flex-1 px-4"
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{ paddingBottom: 8 }}
    >
      <View className="flex-row flex-wrap justify-between gap-y-3">
        {cards.map((card) => {
          const liked = isFavorite(card.id);
          return (
            <View
              key={card.id}
              className="min-h-[168px] w-[48.5%] justify-between rounded-3xl border border-line bg-cream p-4"
            >
              <View className="gap-3">
                <Text className="font-medium text-[11px] uppercase tracking-[1.4px] text-leaf">
                  {card.topic}
                </Text>
                <Text className="font-quote text-[17px] leading-6 tracking-tight text-ink">
                  {card.text}
                </Text>
              </View>
              <Pressable
                accessibilityRole="button"
                onPress={() => onToggleFavorite(card.id)}
                className="mt-4 self-end"
              >
                <Ionicons
                  name={liked ? "heart" : "heart-outline"}
                  size={20}
                  color={liked ? colors.heart : colors.mute}
                />
              </Pressable>
            </View>
          );
        })}
      </View>
    </ScrollView>
  );
}
