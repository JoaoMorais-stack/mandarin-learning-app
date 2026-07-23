import { useRouter, type Href } from "expo-router";

import { AppButton } from "@/components/base/AppButton";
import { AppCard } from "@/components/base/AppCard";
import { AppText } from "@/components/base/AppText";
import { Badge } from "@/components/base/Badge";
import { ScreenContainer } from "@/components/layout/ScreenContainer";

type PlaceholderAction = {
  label: string;
  href: Href;
  variant?: "primary" | "secondary" | "ghost" | "danger";
};

type PlaceholderScreenProps = {
  title: string;
  description: string;
  badge?: string;
  actions?: PlaceholderAction[];
};

export function PlaceholderScreen({
  title,
  description,
  badge = "Placeholder",
  actions = [{ label: "Ir para Inicio", href: "/(tabs)/home" }]
}: PlaceholderScreenProps) {
  const router = useRouter();

  return (
    <ScreenContainer>
      <Badge label={badge} />
      <AppText variant="title">{title}</AppText>
      <AppText color="secondary">{description}</AppText>
      <AppCard>
        <AppText variant="sectionTitle">Status do Prompt 5</AppText>
        <AppText color="secondary">
          Esta tela ja existe para validar a navegacao, mas a funcionalidade real sera
          implementada em prompts futuros.
        </AppText>
      </AppCard>
      {actions.map((action) => (
        <AppButton
          key={String(action.href)}
          label={action.label}
          onPress={() => router.push(action.href)}
          variant={action.variant}
        />
      ))}
    </ScreenContainer>
  );
}
