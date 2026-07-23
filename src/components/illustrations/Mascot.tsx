import { type StyleProp, type ViewStyle } from "react-native";

import { LongziMascotImage, type LongziMascotVariant } from "@/components/illustrations/LongziMascotImage";

export type LongziVariant =
  | "happy"
  | "sad"
  | "greeting"
  | "teaching"
  | "thinking"
  | "proud"
  | "sleeping"
  | "encouraging"
  | "culture"
  | "eating";

export type MascotMood = "calm" | "happy" | "proud" | "sad" | "thinking";

type MascotProps = {
  mood?: MascotMood;
  size?: number;
  style?: StyleProp<ViewStyle>;
  variant?: LongziVariant | LongziMascotVariant;
  withAccessory?: boolean;
};

const moodToVariant: Record<MascotMood, LongziMascotVariant> = {
  calm: "greeting",
  happy: "happy",
  proud: "proud",
  sad: "sad",
  thinking: "thinking"
};

const legacyVariantMap: Record<LongziVariant, LongziMascotVariant> = {
  culture: "culture",
  eating: "eating",
  encouraging: "encouraging",
  greeting: "greeting",
  happy: "happy",
  proud: "proud",
  sad: "sad",
  sleeping: "sleeping",
  teaching: "lessonGuide",
  thinking: "thinking"
};

function resolveVariant(mood: MascotMood, variant?: LongziVariant | LongziMascotVariant): LongziMascotVariant {
  if (!variant) {
    return moodToVariant[mood];
  }

  return legacyVariantMap[variant as LongziVariant] ?? (variant as LongziMascotVariant);
}

export function Mascot({ mood = "calm", size = 112, style, variant }: MascotProps) {
  return <LongziMascotImage size={size} style={style} variant={resolveVariant(mood, variant)} />;
}
