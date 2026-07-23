import { PlaceholderScreen } from "@/components/layout/PlaceholderScreen";

export default function DeleteAccountScreen() {
  return (
    <PlaceholderScreen
      title="Apagar conta"
      description="Fluxo real de exclusao de conta sera conectado ao Supabase em prompt futuro."
      badge="Conta"
      actions={[
        { label: "Cancelar", href: "/settings", variant: "secondary" },
        { label: "Voltar para inicio", href: "/(tabs)/home", variant: "ghost" }
      ]}
    />
  );
}
