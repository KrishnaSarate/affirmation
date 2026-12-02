import { useState, type Ref, type RefObject } from "react";
import { Text, View } from "react-native";
import Swiper from "react-native-deck-swiper";

import { colors, deck, stackPeek } from "@/constants/theme";
import type { Affirmation } from "@/types/affirmation";

type SwipeDeckProps = {
  cards: Affirmation[];
  topicKey: string;
  swiperRef: RefObject<Swiper<Affirmation> | null>;
  onSwiped: () => void;
  tourRef?: Ref<View>;
};

export function SwipeDeck({
  cards,
  topicKey,
  swiperRef,
  onSwiped,
  tourRef,
}: SwipeDeckProps) {
  const [size, setSize] = useState({ width: 0, height: 0 });
  const ready = size.width > 0 && size.height > 0;

  return (
    <View
      ref={tourRef as never}
      className="flex-1"
      onLayout={(e) => {
        const { width, height } = e.nativeEvent.layout;
        setSize({ width, height });
      }}
    >
      {ready ? (
        <View
          style={{
            width: size.width,
            height: size.height,
            position: "relative",
            zIndex: 1,
          }}
        >
          <Swiper
            key={`${topicKey}-${Math.round(size.width)}-${Math.round(size.height)}`}
            ref={swiperRef}
            cards={cards}
            cardIndex={0}
            infinite
            horizontalSwipe
            verticalSwipe
            showSecondCard
            stackSize={deck.stackSize}
            stackSeparation={deck.stackSeparation}
            stackScale={deck.stackScale}
            backgroundColor="transparent"
            cardVerticalMargin={0}
            cardHorizontalMargin={0}
            marginTop={0}
            marginBottom={0}
            containerStyle={{
              backgroundColor: "transparent",
              position: "relative",
            }}
            cardStyle={{
              top: 0,
              left: deck.cardGap,
              width: size.width - deck.cardGap * 2,
              height: Math.max(size.height - stackPeek, 220),
              borderRadius: 28,
              borderWidth: 1,
              borderColor: colors.cardBorder,
              backgroundColor: colors.cream,
            }}
            renderCard={(card, index) => (
              <View className="flex-1 justify-center px-7 py-[34px]">
                <Text className="absolute left-7 top-7 font-medium text-xs uppercase tracking-[1.5px] text-leaf">
                  {card.topic}
                </Text>
                <Text className="font-quote text-[30px] leading-10 tracking-tight text-ink">
                  {card.text}
                </Text>
                <Text className="absolute bottom-7 left-7 font-body text-[13px] text-ink-mute">
                  {index + 1} / {cards.length}
                </Text>
              </View>
            )}
            onSwiped={onSwiped}
          />
        </View>
      ) : null}
    </View>
  );
}
