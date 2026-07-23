import Svg, { Path } from "react-native-svg";

import { useTheme } from "@/theme/theme";

type BrushStrokeProps = {
  color?: string;
  height?: number;
  width?: number;
};

export function BrushStroke({ color, height = 28, width = 180 }: BrushStrokeProps) {
  const theme = useTheme();

  return (
    <Svg width={width} height={height} viewBox="0 0 180 28">
      <Path
        d="M5 17 C32 6 58 13 83 9 C111 4 139 8 176 5 C146 17 119 17 91 20 C61 24 35 23 5 17Z"
        fill={color ?? theme.colors.seal}
        opacity={0.18}
      />
    </Svg>
  );
}

