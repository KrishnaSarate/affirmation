import Ionicons from "@expo/vector-icons/Ionicons";
import type { ComponentProps } from "react";
import { Pressable } from "react-native";

type IconName = ComponentProps<typeof Ionicons>["name"];

type IconButtonProps = {
  name: IconName;
  color: string;
  onPress: () => void;
  active?: boolean;
  large?: boolean;
};

export function IconButton({
  name,
  color,
  onPress,
  active,
  large,
}: IconButtonProps) {
  const size = large ? 76 : 64;

  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={{ width: size, height: size }}
      className={`items-center justify-center rounded-2xl border border-line bg-white ${
        active ? "border-[rgba(225,29,72,0.45)] bg-[rgba(225,29,72,0.14)]" : ""
      } active:opacity-80`}
    >
      <Ionicons name={name} size={large ? 36 : 32} color={color} />
    </Pressable>
  );
}
