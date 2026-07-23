import { PlaceholderScreen } from "@/components/layout/PlaceholderScreen";

export default function PrivacyPolicyScreen() {
  return (
    <PlaceholderScreen
      title="Politica de privacidade"
      description="Texto legal definitivo sera produzido antes da preparacao para Play Store."
      badge="Legal"
      actions={[{ label: "Voltar para configuracoes", href: "/settings" }]}
    />
  );
}
