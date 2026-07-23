export type AudioCatalogKind = "pinyin" | "tone" | "word" | "phrase";

export type AudioCatalogEntry = {
  id: string;
  kind: AudioCatalogKind;
  label: string;
  normalPath: string;
  slowPath?: string;
  status: "planned" | "available";
};

export const audioCatalog: AudioCatalogEntry[] = [
  { id: "pinyin-ni", kind: "pinyin", label: "ni", normalPath: "src/assets/audio/pinyin/ni.mp3", slowPath: "src/assets/audio/pinyin/ni-slow.mp3", status: "planned" },
  { id: "pinyin-hao", kind: "pinyin", label: "hao", normalPath: "src/assets/audio/pinyin/hao.mp3", slowPath: "src/assets/audio/pinyin/hao-slow.mp3", status: "planned" },
  { id: "tone-ma1", kind: "tone", label: "ma1", normalPath: "src/assets/audio/tones/ma1.mp3", slowPath: "src/assets/audio/tones/ma1-slow.mp3", status: "planned" },
  { id: "tone-ma3", kind: "tone", label: "ma3", normalPath: "src/assets/audio/tones/ma3.mp3", slowPath: "src/assets/audio/tones/ma3-slow.mp3", status: "planned" },
  { id: "word-shui", kind: "word", label: "shui", normalPath: "src/assets/audio/words/shui.mp3", slowPath: "src/assets/audio/words/shui-slow.mp3", status: "planned" },
  { id: "phrase-ni-hao", kind: "phrase", label: "ni hao", normalPath: "src/assets/audio/phrases/ni-hao.mp3", slowPath: "src/assets/audio/phrases/ni-hao-slow.mp3", status: "planned" }
];

export function getAudioCatalogEntry(audioId?: string) {
  if (!audioId) {
    return undefined;
  }

  return audioCatalog.find((entry) => entry.id === audioId);
}
