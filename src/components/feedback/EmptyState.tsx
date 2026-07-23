import { AppButton } from "@/components/base/AppButton";
import { AppText } from "@/components/base/AppText";
import { AppCard } from "@/components/base/AppCard";

type EmptyStateProps = {
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
};

export function EmptyState({ title, description, actionLabel, onAction }: EmptyStateProps) {
  return (
    <AppCard>
      <AppText variant="sectionTitle">{title}</AppText>
      <AppText color="secondary">{description}</AppText>
      {actionLabel ? <AppButton label={actionLabel} onPress={onAction} variant="secondary" /> : null}
    </AppCard>
  );
}
