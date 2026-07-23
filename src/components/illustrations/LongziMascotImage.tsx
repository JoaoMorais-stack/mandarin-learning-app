import { Image, StyleSheet, View, type ImageSourcePropType, type StyleProp, type ViewStyle } from "react-native";

export type LongziMascotVariant =
  | "welcome"
  | "homeGreeting"
  | "homeNight"
  | "homeLateNight"
  | "homeMorning"
  | "homeNextLesson"
  | "homeReview"
  | "lessonGuide"
  | "lessonTip"
  | "commonMistake"
  | "lessonComplete"
  | "quizSuccess"
  | "quizError"
  | "quizEncourage"
  | "reviewStart"
  | "reviewDone"
  | "flashcard"
  | "dashboardProud"
  | "dashboardEmpty"
  | "profile"
  | "settings"
  | "culture"
  | "cultureFlag"
  | "lantern"
  | "calligraphy"
  | "tea"
  | "greatWall"
  | "festival"
  | "tones"
  | "hanzi"
  | "vocabulary"
  | "eating"
  | "happy"
  | "sad"
  | "greeting"
  | "teaching"
  | "thinking"
  | "proud"
  | "sleeping"
  | "encouraging";

type LongziMascotImageProps = {
  accessibilityLabel?: string;
  compact?: boolean;
  size?: number;
  style?: StyleProp<ViewStyle>;
  variant?: LongziMascotVariant;
};

const mascotSources: Record<LongziMascotVariant, ImageSourcePropType> = {
  calligraphy: require("../../assets/mascot/longzi/poses/longzi-calligraphy.png"),
  commonMistake: require("../../assets/mascot/longzi/poses/longzi-thinking.png"),
  culture: require("../../assets/mascot/longzi/poses/longzi-culture-flag.png"),
  cultureFlag: require("../../assets/mascot/longzi/poses/longzi-culture-flag.png"),
  dashboardEmpty: require("../../assets/mascot/longzi/poses/longzi-home-return.png"),
  dashboardProud: require("../../assets/mascot/longzi/poses/longzi-home-proud.png"),
  eating: require("../../assets/mascot/longzi/poses/longzi-eating-lamian.png"),
  encouraging: require("../../assets/mascot/longzi/poses/longzi-encouraging.png"),
  festival: require("../../assets/mascot/longzi/poses/longzi-festival.png"),
  flashcard: require("../../assets/mascot/longzi/poses/longzi-flashcards.png"),
  greatWall: require("../../assets/mascot/longzi/poses/longzi-great-wall.png"),
  greeting: require("../../assets/mascot/longzi/poses/longzi-greeting.png"),
  hanzi: require("../../assets/mascot/longzi/poses/longzi-hanzi.png"),
  happy: require("../../assets/mascot/longzi/poses/longzi-happy-01.png"),
  homeGreeting: require("../../assets/mascot/longzi/poses/longzi-home-map.png"),
  homeLateNight: require("../../assets/mascot/longzi/poses/longzi-sleeping.png"),
  homeMorning: require("../../assets/mascot/longzi/poses/longzi-morning.png"),
  homeNextLesson: require("../../assets/mascot/longzi/poses/longzi-home-next-lesson.png"),
  homeNight: require("../../assets/mascot/longzi/poses/longzi-tea-focus.png"),
  homeReview: require("../../assets/mascot/longzi/poses/longzi-home-review.png"),
  lantern: require("../../assets/mascot/longzi/poses/longzi-lantern.png"),
  lessonComplete: require("../../assets/mascot/longzi/poses/longzi-celebrating.png"),
  lessonGuide: require("../../assets/mascot/longzi/poses/longzi-teaching-board.png"),
  lessonTip: require("../../assets/mascot/longzi/poses/longzi-teaching-scroll.png"),
  profile: require("../../assets/mascot/longzi/poses/longzi-happy-02.png"),
  proud: require("../../assets/mascot/longzi/poses/longzi-proud.png"),
  quizEncourage: require("../../assets/mascot/longzi/poses/longzi-quiz-encourage.png"),
  quizError: require("../../assets/mascot/longzi/poses/longzi-quiz-error.png"),
  quizSuccess: require("../../assets/mascot/longzi/poses/longzi-quiz-success.png"),
  reviewDone: require("../../assets/mascot/longzi/poses/longzi-review-done.png"),
  reviewStart: require("../../assets/mascot/longzi/poses/longzi-review.png"),
  sad: require("../../assets/mascot/longzi/poses/longzi-sad.png"),
  settings: require("../../assets/mascot/longzi/poses/longzi-sleeping.png"),
  sleeping: require("../../assets/mascot/longzi/poses/longzi-sleeping.png"),
  tea: require("../../assets/mascot/longzi/poses/longzi-tea.png"),
  teaching: require("../../assets/mascot/longzi/poses/longzi-teaching-board.png"),
  thinking: require("../../assets/mascot/longzi/poses/longzi-thinking.png"),
  tones: require("../../assets/mascot/longzi/poses/longzi-tones.png"),
  vocabulary: require("../../assets/mascot/longzi/poses/longzi-vocabulary.png"),
  welcome: require("../../assets/mascot/longzi/poses/longzi-welcome.png")
};

export const approvedLongziMascotVariants = Object.keys(mascotSources) as LongziMascotVariant[];

export function LongziMascotImage({
  accessibilityLabel,
  compact = false,
  size = 112,
  style,
  variant = "welcome"
}: LongziMascotImageProps) {
  const resolvedVariant = mascotSources[variant] ? variant : "welcome";
  const resolvedSize = compact ? Math.round(size * 0.82) : size;

  return (
    <View style={[styles.wrapper, { height: resolvedSize, width: resolvedSize }, style]}>
      <Image
        accessibilityLabel={accessibilityLabel ?? `Longzi ${resolvedVariant}`}
        resizeMode="contain"
        source={mascotSources[resolvedVariant]}
        style={styles.image}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  image: {
    height: "100%",
    width: "100%"
  },
  wrapper: {
    alignItems: "center",
    backgroundColor: "transparent",
    justifyContent: "center"
  }
});
