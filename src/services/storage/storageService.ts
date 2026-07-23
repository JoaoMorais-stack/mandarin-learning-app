export const storageServiceStatus =
  "Storage real para foto de perfil e assets ainda nao foi conectado.";

export function getStoragePlaceholderPlan() {
  return {
    profileImages: "Upload de imagem fica para prompt futuro.",
    audioAssets: "Arquivos de audio serao tratados com servico proprio depois.",
    documents: "Termos e politicas permanecem locais nesta etapa."
  };
}
