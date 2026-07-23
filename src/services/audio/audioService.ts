export type AudioPlaybackPlaceholderResult = {
  ok: false;
  audioId?: string;
  message: string;
};

export function playAudioPlaceholder(audioId?: string): AudioPlaybackPlaceholderResult {
  return {
    audioId,
    message: "Audio real ainda nao foi implementado neste projeto base.",
    ok: false
  };
}

export { playAudioById } from "@/services/audio/audioPlaybackService";
export type { AudioPlaybackResult } from "@/services/audio/audioPlaybackService";
