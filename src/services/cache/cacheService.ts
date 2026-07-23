export const cacheServiceStatus =
  "Cache real com AsyncStorage/FileSystem sera implementado em prompts futuros.";

export function getCachePlaceholderPlan() {
  return {
    localPreferences: "AsyncStorage ja esta em uso para preferencias.",
    futureContentCache: "Conteudo offline e assets entram depois.",
    futureInvalidation: "Invalidacao por versao de conteudo entra com backend real."
  };
}
