import { getAudioCatalogEntry } from "@/services/audio/audioCatalog";

export type AudioPlaybackResult = {
  audioId?: string;
  message: string;
  ok: boolean;
  status: "missing" | "planned" | "available" | "error";
};

export async function playAudioById(audioId?: string): Promise<AudioPlaybackResult> {
  const entry = getAudioCatalogEntry(audioId);

  if (!entry) {
    return {
      audioId,
      message: "Audio ainda nao catalogado para este item.",
      ok: false,
      status: "missing"
    };
  }

  if (entry.status !== "available") {
    return {
      audioId: entry.id,
      message: `Audio de ${entry.label} esta planejado para o MVP, mas ainda nao foi gravado.`,
      ok: false,
      status: "planned"
    };
  }

  return {
    audioId: entry.id,
    message: "Audio pronto para reproducao quando os arquivos locais entrarem no app.",
    ok: true,
    status: "available"
  };
}
