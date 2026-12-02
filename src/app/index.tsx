import Ionicons from "@expo/vector-icons/Ionicons";
import { LinearGradient } from "expo-linear-gradient";
import { useTourTarget } from "guideway";
import { useRef, useState } from "react";
import { Pressable, Text, View } from "react-native";
import type Swiper from "react-native-deck-swiper";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { ActionBar } from "@/components/ActionBar";
import { AffirmationGrid } from "@/components/AffirmationGrid";
import { SwipeDeck } from "@/components/SwipeDeck";
import { TopicChips } from "@/components/TopicChips";
import { GRADIENT, colors } from "@/constants/theme";
import { useFavorites } from "@/hooks/useFavorites";
import type { Affirmation, Topic, ViewMode } from "@/types/affirmation";
import affirmationsData from "@/data/affirmations.json";

const all = affirmationsData as Affirmation[];

export default function Index() {
  const insets = useSafeAreaInsets();
  const swiperRef = useRef<Swiper<Affirmation>>(null);

  const topicsTarget = useTourTarget("topics");
  const deckTarget = useTourTarget("deck");
  const actionsTarget = useTourTarget("actions");
  const viewToggleTarget = useTourTarget("view-toggle");

  const [topic, setTopic] = useState<Topic>("Confidence");
  const [viewMode, setViewMode] = useState<ViewMode>("swipe");
  const [cardIndex, setCardIndex] = useState(0);
  const { favoriteCount, isFavorite, toggleFavorite } = useFavorites();

  const cards = all.filter((item) => item.topic === topic);
  const current = cards[cardIndex % Math.max(cards.length, 1)];
  const liked = current ? isFavorite(current.id) : false;

  const changeTopic = (nextTopic: Topic) => {
    setTopic(nextTopic);
    setCardIndex(0);
  };

  return (
    <LinearGradient colors={[...GRADIENT]} style={{ flex: 1 }}>
      <View
        className="flex-1 gap-3"
        style={{
          paddingTop: insets.top + 16,
          paddingBottom: Math.max(insets.bottom, 10) + 4,
        }}
      >
        <View className="flex-row items-start justify-between gap-3 px-5">
          <View className="flex-1 gap-1">
            <Text className="font-display text-[32px] tracking-tight text-ink">
              Affirmation
            </Text>
            <Text className="font-body text-sm text-ink-mute">
              {viewMode === "swipe"
                ? "Swipe any direction for the next card"
                : "Browse affirmations in a soft grid"}
            </Text>
          </View>

          <View className="mt-1 flex-row items-center gap-2">
            <View className="flex-row items-center gap-1.5 rounded-2xl border border-line bg-cream/90 px-3 py-2">
              <Ionicons name="heart" size={18} color={colors.heart} />
              <Text className="font-semibold text-sm text-ink">
                {favoriteCount}
              </Text>
            </View>

            <View ref={viewToggleTarget as never}>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel={
                  viewMode === "swipe"
                    ? "Switch to list view"
                    : "Switch to swipe view"
                }
                onPress={() =>
                  setViewMode((mode) => (mode === "swipe" ? "list" : "swipe"))
                }
                className="h-10 w-10 items-center justify-center rounded-xl border border-line bg-cream"
              >
                <Ionicons
                  name={viewMode === "swipe" ? "grid-outline" : "albums-outline"}
                  size={20}
                  color={colors.ink}
                />
              </Pressable>
            </View>
          </View>
        </View>

        <TopicChips
          selected={topic}
          onSelect={changeTopic}
          tourRef={topicsTarget}
        />

        {viewMode === "swipe" ? (
          <SwipeDeck
            cards={cards}
            topicKey={topic}
            swiperRef={swiperRef}
            tourRef={deckTarget}
            onSwiped={() => {
              setCardIndex((index) => (index + 1) % cards.length);
            }}
          />
        ) : (
          <AffirmationGrid
            cards={cards}
            isFavorite={isFavorite}
            onToggleFavorite={toggleFavorite}
          />
        )}

        {viewMode === "swipe" ? (
          <ActionBar
            liked={liked}
            tourRef={actionsTarget}
            onBack={() => {
              const prev = (cardIndex - 1 + cards.length) % cards.length;
              swiperRef.current?.jumpToCardIndex(prev);
              setCardIndex(prev);
            }}
            onFavorite={() => {
              if (current) toggleFavorite(current.id);
            }}
            onNext={() => swiperRef.current?.swipeLeft()}
          />
        ) : null}
      </View>
    </LinearGradient>
  );
}
