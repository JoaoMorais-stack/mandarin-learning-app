import { PlaceholderScreen } from "@/components/layout/PlaceholderScreen";

export default function EditProfileScreen() {
  return (
    <PlaceholderScreen
      title="Editar perfil"
      description="Tela planejada para nome, foto opcional e meta diaria."
      actions={[
        { label: "Voltar para perfil", href: "/(tabs)/profile" },
        { label: "Abrir configuracoes", href: "/settings", variant: "secondary" }
      ]}
    />
  );
}
