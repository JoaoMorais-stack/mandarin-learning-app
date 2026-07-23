import { Volume2 } from "lucide-react-native";
import { Alert } from "react-native";

import { AppButton } from "@/components/base/AppButton";
import { playAudioById } from "@/services/audio/audioPlaybackService";
import { useTheme } from "@/theme/theme";

type AudioButtonProps = {
  audioId?: string;
  label?: string;
};

export function AudioButton({ audioId, label = "Ouvir" }: AudioButtonProps) {
  const theme = useTheme();

  async function handlePress() {
    const result = await playAudioById(audioId);
    Alert.alert(result.ok ? "Audio" : "Audio em breve", result.message);
  }

  return (
    <AppButton
      label={label}
      onPress={() => {
        void handlePress();
      }}
      variant="secondary"
      icon={<Volume2 size={18} color={theme.colors.audio} />}
    />
  );
}
