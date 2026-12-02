import type { Ref } from "react";
import { View } from "react-native";

import { IconButton } from "@/components/IconButton";
import { colors } from "@/constants/theme";

type ActionBarProps = {
  liked: boolean;
  onBack: () => void;
  onFavorite: () => void;
  onNext: () => void;
  tourRef?: Ref<View>;
};

export function ActionBar({
  liked,
  onBack,
  onFavorite,
  onNext,
  tourRef,
}: ActionBarProps) {
  return (
    <View
      ref={tourRef as never}
      className="z-10 flex-row items-center justify-between px-8"
    >
      <IconButton
        name="chevron-back"
        color={colors.ink}
        onPress={onBack}
      />
      <IconButton
        name={liked ? "heart" : "heart-outline"}
        color={liked ? colors.heart : colors.ink}
        active={liked}
        large
        onPress={onFavorite}
      />
      <IconButton
        name="chevron-forward"
        color={colors.ink}
        onPress={onNext}
      />
    </View>
  );
}
