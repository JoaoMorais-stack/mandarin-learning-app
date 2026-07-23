import type { PropsWithChildren, ReactNode } from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { useTheme } from "@/theme/theme";

type ScreenContainerProps = PropsWithChildren<{
  scroll?: boolean;
  footer?: ReactNode;
}>;

export function ScreenContainer({ children, scroll = true, footer }: ScreenContainerProps) {
  const theme = useTheme();
  const contentStyle = [
    styles.content,
    {
      gap: theme.spacing.lg,
      padding: theme.spacing.lg
    }
  ];

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: theme.colors.background }]}>
      {scroll ? (
        <ScrollView contentContainerStyle={contentStyle} showsVerticalScrollIndicator={false}>
          {children}
        </ScrollView>
      ) : (
        <View style={contentStyle}>{children}</View>
      )}
      {footer ? <View style={[styles.footer, { padding: theme.spacing.lg }]}>{footer}</View> : null}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  content: {
    alignSelf: "center",
    flexGrow: 1,
    maxWidth: 760,
    width: "100%"
  },
  footer: {
    alignSelf: "center",
    maxWidth: 760,
    width: "100%"
  },
  safeArea: {
    flex: 1
  }
});
