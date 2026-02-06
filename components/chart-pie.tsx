import { View, Text } from "react-native";
import Svg, { Circle, Path, Text as SvgText } from "react-native-svg";
import { useColors } from "@/hooks/use-colors";

interface PieChartProps {
  data: Array<{
    label: string;
    value: number;
  }>;
  size?: number;
}

export function PieChart({ data, size = 200 }: PieChartProps) {
  const colors = useColors();

  if (!data || data.length === 0) {
    return (
      <View className="items-center gap-4">
        <View className="items-center justify-center" style={{ width: size, height: size }}>
          <Text className="text-muted">Sem dados</Text>
        </View>
      </View>
    );
  }

  const total = data.reduce((sum, item) => sum + (item.value || 0), 0);

  if (total === 0) {
    return (
      <View className="items-center gap-4">
        <View className="items-center justify-center" style={{ width: size, height: size }}>
          <Text className="text-muted">Sem dados</Text>
        </View>
      </View>
    );
  }

  const radius = size / 2 - 10;
  const centerX = size / 2;
  const centerY = size / 2;

  // Cores alternadas
  const pieColors = [colors.foreground, colors.muted];

  let currentAngle = -Math.PI / 2;
  const slices: Array<{
    label: string;
    value: number;
    percentage: number;
    color: string;
    startAngle: number;
    endAngle: number;
  }> = [];

  data.forEach((item, index) => {
    const percentage = (item.value / total) * 100;
    const sliceAngle = (item.value / total) * 2 * Math.PI;
    const endAngle = currentAngle + sliceAngle;
    const color = pieColors[index % pieColors.length];

    slices.push({
      label: item.label,
      value: item.value,
      percentage,
      color,
      startAngle: currentAngle,
      endAngle,
    });

    currentAngle = endAngle;
  });

  const describeArc = (startAngle: number, endAngle: number) => {
    const startX = centerX + radius * Math.cos(startAngle);
    const startY = centerY + radius * Math.sin(startAngle);
    const endX = centerX + radius * Math.cos(endAngle);
    const endY = centerY + radius * Math.sin(endAngle);

    const largeArc = endAngle - startAngle > Math.PI ? 1 : 0;

    return `M ${centerX} ${centerY} L ${startX} ${startY} A ${radius} ${radius} 0 ${largeArc} 1 ${endX} ${endY} Z`;
  };

  return (
    <View className="items-center gap-4">
      <Svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        {slices.map((slice, index) => (
          <Path
            key={`slice-${index}`}
            d={describeArc(slice.startAngle, slice.endAngle)}
            fill={slice.color}
            stroke={colors.background}
            strokeWidth="2"
          />
        ))}
      </Svg>

      <View className="gap-2 w-full">
        {slices.map((slice, index) => (
          <View key={`legend-${index}`} className="flex-row items-center gap-2">
            <View
              style={{
                width: 12,
                height: 12,
                borderRadius: 2,
                backgroundColor: slice.color,
              }}
            />
            <Text className="flex-1 text-sm text-foreground">{slice.label}</Text>
            <Text className="text-sm font-semibold text-foreground">
              {slice.percentage.toFixed(1)}%
            </Text>
          </View>
        ))}
      </View>
    </View>
  );
}
