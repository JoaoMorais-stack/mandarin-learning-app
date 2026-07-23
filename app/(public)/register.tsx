import { useRouter } from "expo-router";
import { useState } from "react";
import { Controller, type Control, useForm } from "react-hook-form";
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
import type { SignUpInput } from "@/types";

const registerSchema = z.object({
  displayName: z.string().trim().min(2, "Informe seu nome."),
  email: z.string().trim().email("Informe um email valido."),
  password: z.string().min(6, "Use pelo menos 6 caracteres.")
});

export default function RegisterScreen() {
  const router = useRouter();
  const { isConfigured, signUp } = useAuth();
  const [screenMessage, setScreenMessage] = useState<string | null>(null);

  const {
    control,
    formState: { errors, isSubmitting },
    handleSubmit,
    setError
  } = useForm<SignUpInput>({
    defaultValues: {
      displayName: "",
      email: "",
      password: ""
    }
  });

  async function onSubmit(values: SignUpInput) {
    setScreenMessage(null);
    const parsed = registerSchema.safeParse(values);

    if (!parsed.success) {
      parsed.error.issues.forEach((issue) => {
        const field = issue.path[0];

        if (field === "displayName" || field === "email" || field === "password") {
          setError(field, { message: issue.message });
        }
      });
      return;
    }

    const result = await signUp(parsed.data);

    if (!result.ok) {
      setScreenMessage(result.message ?? "Nao foi possivel criar a conta agora.");
      return;
    }

    if (result.needsEmailConfirmation) {
      setScreenMessage("Conta criada. Confira seu email para confirmar o cadastro.");
      return;
    }

    router.replace("/(tabs)/home");
  }

  return (
    <ScreenContainer>
      <Badge label={isConfigured ? "cadastro real" : "modo demo"} variant={isConfigured ? "success" : "accent"} />
      <AppText variant="hero">Criar conta</AppText>
      <AppText color="secondary">Crie seu perfil para sincronizar estudos no Supabase.</AppText>

      {!isConfigured ? (
        <AppCard tone="cool">
          <AppText variant="sectionTitle">Supabase pendente</AppText>
          <AppText color="secondary">{supabaseStatus}</AppText>
          <AppButton label="Continuar no modo demo" onPress={() => router.replace("/(tabs)/home")} variant="secondary" />
        </AppCard>
      ) : null}

      <AppCard>
        <FormField control={control} error={errors.displayName?.message} label="Nome" name="displayName" placeholder="Seu nome" />
        <FormField
          autoCapitalize="none"
          control={control}
          error={errors.email?.message}
          keyboardType="email-address"
          label="Email"
          name="email"
          placeholder="voce@email.com"
        />
        <FormField
          control={control}
          error={errors.password?.message}
          label="Senha"
          name="password"
          placeholder="Minimo de 6 caracteres"
          secureTextEntry
        />
        {screenMessage ? (
          <AppText color={screenMessage.includes("criada") ? "success" : "danger"}>{screenMessage}</AppText>
        ) : null}
        <AppButton
          label="Criar conta"
          loading={isSubmitting}
          onPress={() => {
            void handleSubmit(onSubmit)();
          }}
        />
      </AppCard>

      <View style={styles.actions}>
        <AppButton label="Ja tenho conta" onPress={() => router.push("/(public)/login")} variant="secondary" />
      </View>
    </ScreenContainer>
  );
}

type FormFieldProps = {
  autoCapitalize?: "none" | "sentences" | "words" | "characters";
  control: Control<SignUpInput>;
  error?: string;
  keyboardType?: "default" | "email-address";
  label: string;
  name: keyof SignUpInput;
  placeholder: string;
  secureTextEntry?: boolean;
};

function FormField({
  autoCapitalize,
  control,
  error,
  keyboardType = "default",
  label,
  name,
  placeholder,
  secureTextEntry
}: FormFieldProps) {
  const theme = useTheme();

  return (
    <View style={styles.field}>
      <AppText variant="label">{label}</AppText>
      <Controller
        control={control}
        name={name}
        render={({ field: { onBlur, onChange, value } }) => (
          <TextInput
            autoCapitalize={autoCapitalize}
            keyboardType={keyboardType}
            onBlur={onBlur}
            onChangeText={onChange}
            placeholder={placeholder}
            placeholderTextColor={theme.colors.textMuted}
            secureTextEntry={secureTextEntry}
            style={[
              styles.input,
              {
                backgroundColor: theme.colors.surfaceElevated,
                borderColor: error ? theme.colors.danger : theme.colors.border,
                color: theme.colors.textPrimary
              }
            ]}
            value={value}
          />
        )}
      />
      {error ? <AppText color="danger">{error}</AppText> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  actions: {
    gap: 12
  },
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
