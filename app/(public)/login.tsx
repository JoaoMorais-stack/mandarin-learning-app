import { useRouter } from "expo-router";
import { useState } from "react";
import { Controller, type Control, useForm } from "react-hook-form";
import { StyleSheet, TextInput, View } from "react-native";
import { z } from "zod";

import { AppButton } from "@/components/base/AppButton";
import { AppCard } from "@/components/base/AppCard";
import { AppText } from "@/components/base/AppText";
import { Badge } from "@/components/base/Badge";
import { useAuth } from "@/features/auth";
import { ScreenContainer } from "@/components/layout/ScreenContainer";
import { supabaseStatus } from "@/services/supabase/client";
import { useTheme } from "@/theme/theme";
import type { SignInInput } from "@/types";

const loginSchema = z.object({
  email: z.string().trim().email("Informe um email valido."),
  password: z.string().min(6, "Digite pelo menos 6 caracteres.")
});

export default function LoginScreen() {
  const router = useRouter();
  const { isConfigured, signIn } = useAuth();
  const [screenMessage, setScreenMessage] = useState<string | null>(null);

  const {
    control,
    formState: { errors, isSubmitting },
    handleSubmit,
    setError
  } = useForm<SignInInput>({
    defaultValues: {
      email: "",
      password: ""
    }
  });

  async function onSubmit(values: SignInInput) {
    setScreenMessage(null);
    const parsed = loginSchema.safeParse(values);

    if (!parsed.success) {
      parsed.error.issues.forEach((issue) => {
        const field = issue.path[0];

        if (field === "email" || field === "password") {
          setError(field, { message: issue.message });
        }
      });
      return;
    }

    const result = await signIn(parsed.data);

    if (result.ok) {
      router.replace("/(tabs)/home");
      return;
    }

    setScreenMessage(result.message ?? "Nao foi possivel entrar agora.");
  }

  return (
    <ScreenContainer>
      <Badge label={isConfigured ? "supabase" : "modo demo"} variant={isConfigured ? "success" : "info"} />
      <AppText variant="hero">Entrar</AppText>
      <AppText color="secondary">Use sua conta para salvar progresso, revisoes e preferencias.</AppText>

      {!isConfigured ? (
        <AppCard tone="cool">
          <AppText variant="sectionTitle">Supabase pendente</AppText>
          <AppText color="secondary">{supabaseStatus}</AppText>
          <AppButton label="Entrar no modo demo" onPress={() => router.replace("/(tabs)/home")} variant="secondary" />
        </AppCard>
      ) : null}

      <AppCard>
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
          placeholder="Sua senha"
          secureTextEntry
        />
        {screenMessage ? <AppText color="danger">{screenMessage}</AppText> : null}
        <AppButton
          label="Entrar"
          loading={isSubmitting}
          onPress={() => {
            void handleSubmit(onSubmit)();
          }}
        />
      </AppCard>

      <View style={styles.actions}>
        <AppButton label="Criar conta" onPress={() => router.push("/(public)/register")} variant="secondary" />
        <AppButton
          label="Esqueci minha senha"
          onPress={() => router.push("/(public)/forgot-password")}
          variant="ghost"
        />
      </View>
    </ScreenContainer>
  );
}

type FormFieldProps = {
  autoCapitalize?: "none" | "sentences" | "words" | "characters";
  control: Control<SignInInput>;
  error?: string;
  keyboardType?: "default" | "email-address";
  label: string;
  name: keyof SignInInput;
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
