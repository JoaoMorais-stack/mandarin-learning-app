import { AppButton } from "@/components/base/AppButton";
import { AppCard } from "@/components/base/AppCard";
import { AppText } from "@/components/base/AppText";

type ErrorStateProps = {
  title?: string;
  description?: string;
  onRetry?: () => void;
};

export function ErrorState({
  title = "Nao foi possivel carregar.",
  description = "Tente novamente em alguns segundos.",
  onRetry
}: ErrorStateProps) {
  return (
    <AppCard>
      <AppText variant="sectionTitle" color="danger">
        {title}
      </AppText>
      <AppText color="secondary">{description}</AppText>
      {onRetry ? <AppButton label="Tentar novamente" onPress={onRetry} variant="secondary" /> : null}
    </AppCard>
  );
}
