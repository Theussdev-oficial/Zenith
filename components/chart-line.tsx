import { View, Text } from "react-native";
import { useColors } from "@/hooks/use-colors";

interface LineChartProps {
  data: Array<{
    label: string;
    value: number;
  }>;
  height?: number;
}

export function LineChart({ data, height = 150 }: LineChartProps) {
  const colors = useColors();

  if (data.length < 2) {
    return (
      <View className="items-center justify-center" style={{ height }}>
        <Text className="text-muted">Dados insuficientes</Text>
      </View>
    );
  }

  const maxValue = Math.max(...data.map((d) => d.value), 1);
  const minValue = Math.min(...data.map((d) => d.value), 0);
  const range = maxValue - minValue || 1;

  const points = data.map((item, index) => {
    const x = (index / (data.length - 1)) * 100;
    const y = ((maxValue - item.value) / range) * 100;
    return { x, y, ...item };
  });

  return (
    <View className="w-full" style={{ height }}>
      <View className="flex-1 relative">
        <View className="absolute inset-0 flex-row">
          {[0, 1, 2, 3, 4].map((i) => (
            <View
              key={i}
              className="flex-1 border-r"
              style={{ borderRightColor: colors.border }}
            />
          ))}
        </View>

        <View className="flex-1 relative">
          {points.map((point, index) => (
            <View
              key={index}
              className="absolute w-2 h-2 rounded-full"
              style={{
                left: `${point.x}%`,
                top: `${point.y}%`,
                backgroundColor: colors.foreground,
                transform: [{ translateX: -4 }, { translateY: -4 }],
              }}
            />
          ))}
        </View>
      </View>

      <View className="flex-row justify-between mt-2 px-2">
        {points.map((point, index) => (
          <Text key={index} className="text-xs text-muted">
            {point.label}
          </Text>
        ))}
      </View>
    </View>
  );
}
