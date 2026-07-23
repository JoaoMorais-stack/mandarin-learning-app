import Svg, { Circle, Path } from "react-native-svg";

import { useTheme } from "@/theme/theme";

type ChinaMountainsProps = {
  height?: number;
  width?: number;
};

export function ChinaMountains({ height = 92, width = 280 }: ChinaMountainsProps) {
  const theme = useTheme();

  return (
    <Svg width={width} height={height} viewBox="0 0 280 92">
      <Circle cx="224" cy="22" r="16" fill={theme.colors.goldSoft} />
      <Path d="M0 74 C28 46 43 39 67 62 C91 31 113 24 145 64 C169 48 188 43 213 66 C235 50 252 47 280 72 L280 92 L0 92Z" fill={theme.colors.mountainFar} />
      <Path d="M0 82 C33 55 60 53 85 77 C119 38 151 37 184 78 C213 60 241 62 280 82 L280 92 L0 92Z" fill={theme.colors.mountainNear} opacity={0.88} />
    </Svg>
  );
}

