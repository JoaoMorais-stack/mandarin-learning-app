import Svg, { Path } from "react-native-svg";

import { useTheme } from "@/theme/theme";

type ToneWavesProps = {
  width?: number;
};

export function ToneWaves({ width = 220 }: ToneWavesProps) {
  const theme = useTheme();

  return (
    <Svg width={width} height={72} viewBox="0 0 220 72">
      <Path d="M12 52 C38 16 63 16 90 52" fill="none" stroke={theme.colors.primary} strokeLinecap="round" strokeWidth="6" />
      <Path d="M84 52 C108 52 130 28 152 28" fill="none" stroke={theme.colors.gold} strokeLinecap="round" strokeWidth="6" />
      <Path d="M145 22 C166 54 184 54 208 20" fill="none" stroke={theme.colors.seal} strokeLinecap="round" strokeWidth="6" />
    </Svg>
  );
}

