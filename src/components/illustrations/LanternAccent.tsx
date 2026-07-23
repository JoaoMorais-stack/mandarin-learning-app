import Svg, { Ellipse, Line, Path, Rect } from "react-native-svg";

import { useTheme } from "@/theme/theme";

type LanternAccentProps = {
  size?: number;
};

export function LanternAccent({ size = 74 }: LanternAccentProps) {
  const theme = useTheme();

  return (
    <Svg width={size} height={size} viewBox="0 0 74 74">
      <Line x1="37" y1="4" x2="37" y2="15" stroke={theme.colors.borderStrong} strokeLinecap="round" strokeWidth="3" />
      <Rect x="26" y="12" width="22" height="6" rx="3" fill={theme.colors.gold} />
      <Ellipse cx="37" cy="38" rx="22" ry="25" fill={theme.colors.lantern} />
      <Path d="M24 24 C33 31 42 31 50 24" fill="none" stroke={theme.colors.sealSoft} strokeLinecap="round" strokeWidth="3" opacity={0.85} />
      <Path d="M22 41 C32 48 43 48 52 41" fill="none" stroke={theme.colors.sealSoft} strokeLinecap="round" strokeWidth="3" opacity={0.85} />
      <Rect x="27" y="62" width="20" height="5" rx="2.5" fill={theme.colors.gold} />
      <Line x1="37" y1="67" x2="37" y2="72" stroke={theme.colors.gold} strokeLinecap="round" strokeWidth="3" />
    </Svg>
  );
}

