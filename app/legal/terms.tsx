import { PlaceholderScreen } from "@/components/layout/PlaceholderScreen";

export default function TermsScreen() {
  return (
    <PlaceholderScreen
      title="Termos de uso"
      description="Termos definitivos entram antes do lancamento. Esta tela valida a rota legal."
      badge="Legal"
      actions={[{ label: "Voltar para configuracoes", href: "/settings" }]}
    />
  );
}
