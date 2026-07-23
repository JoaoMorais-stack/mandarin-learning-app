import { useRouter } from "expo-router";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { StyleSheet, TextInput, View } from "react-native";
import { z } from "zod";

import { AppButton } from "@/components/base/AppButton";
import { AppCard } from "@/components/base/AppCard";
import { AppText } from "@/components/base/AppText";
import { Badge } from "@/components/base/Badge";
import { ScreenContainer } from "@/components/layout/ScreenContainer";
import { useAuth } from "@/features/auth";
import { supabaseStatus } from "@/services/supabase/client";
import { useTheme } from "@/theme/theme";

type ResetForm = {
  email: string;
};

const resetSchema = z.object({
  email: z.string().trim().email("Informe um email valido.")
});

export default function ForgotPasswordScreen() {
  const router = useRouter();
  const theme = useTheme();
  const { isConfigured, resetPassword } = useAuth();
  const [screenMessage, setScreenMessage] = useState<string | null>(null);
  const [isSuccess, setIsSuccess] = useState(false);

  const {
    control,
    formState: { errors, isSubmitting },
    handleSubmit,
    setError
  } = useForm<ResetForm>({
    defaultValues: {
      email: ""
    }
  });

  async function onSubmit(values: ResetForm) {
    setScreenMessage(null);
    setIsSuccess(false);
    const parsed = resetSchema.safeParse(values);

    if (!parsed.success) {
      parsed.error.issues.forEach((issue) => {
        if (issue.path[0] === "email") {
          setError("email", { message: issue.message });
        }
      });
      return;
    }

    const result = await resetPassword(parsed.data.email);

    setIsSuccess(result.ok);
    setScreenMessage(result.message ?? "Nao foi possivel enviar a recuperacao agora.");
  }

  return (
    <ScreenContainer>
      <Badge label={isConfigured ? "recuperacao" : "modo demo"} variant={isConfigured ? "success" : "info"} />
      <AppText variant="hero">Recuperar senha</AppText>
      <AppText color="secondary">Receba um link de recuperacao no email cadastrado.</AppText>

      {!isConfigured ? (
        <AppCard tone="cool">
          <AppText variant="sectionTitle">Supabase pendente</AppText>
          <AppText color="secondary">{supabaseStatus}</AppText>
        </AppCard>
      ) : null}

      <AppCard>
        <View style={styles.field}>
          <AppText variant="label">Email</AppText>
          <Controller
            control={control}
            name="email"
            render={({ field: { onBlur, onChange, value } }) => (
              <TextInput
                autoCapitalize="none"
                keyboardType="email-address"
                onBlur={onBlur}
                onChangeText={onChange}
                placeholder="voce@email.com"
                placeholderTextColor={theme.colors.textMuted}
                style={[
                  styles.input,
                  {
                    backgroundColor: theme.colors.surfaceElevated,
                    borderColor: errors.email ? theme.colors.danger : theme.colors.border,
                    color: theme.colors.textPrimary
                  }
                ]}
                value={value}
              />
            )}
          />
          {errors.email?.message ? <AppText color="danger">{errors.email.message}</AppText> : null}
        </View>

        {screenMessage ? <AppText color={isSuccess ? "success" : "danger"}>{screenMessage}</AppText> : null}
        <AppButton
          label="Enviar link"
          loading={isSubmitting}
          onPress={() => {
            void handleSubmit(onSubmit)();
          }}
        />
      </AppCard>

      <AppButton label="Voltar para login" onPress={() => router.push("/(public)/login")} variant="secondary" />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  field: {
    gap: 8
  },
  input: {
    borderRadius: 12,
    borderWidth: 1,
    fontSize: 16,
    minHeight: 48,
    paddingHorizontal: 14
  }
});
