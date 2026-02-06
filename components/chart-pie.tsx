import { View, Text } from "react-native";
import { useColors } from "@/hooks/use-colors";

interface PieChartProps {
  data: Array<{
    label: string;
    value: number;
    color?: string;
  }>;
  size?: number;
}

export function PieChart({ data, size = 200 }: PieChartProps) {
  const colors = useColors();
  const total = data.reduce((sum, item) => sum + item.value, 0);

  // Cores alternadas entre preto e cinza
  const defaultColors = [colors.foreground, colors.muted];

  return (
    <View className="items-center gap-4">
      <View
        style={{
          width: size,
          height: size,
          borderRadius: size / 2,
          overflow: "hidden",
        }}
      >
        <View className="flex-1 flex-row">
          {data.map((item, index) => {
            const percentage = (item.value / total) * 100;
            const color = item.color || defaultColors[index % defaultColors.length];

            return (
              <View
                key={index}
                style={{
                  flex: percentage,
                  backgroundColor: color,
                  borderRightWidth: 1,
                  borderRightColor: colors.background,
                }}
              />
            );
          })}
        </View>
      </View>

      <View className="gap-2 w-full">
        {data.map((item, index) => (
          <View key={index} className="flex-row items-center gap-2">
            <View
              style={{
                width: 12,
                height: 12,
                borderRadius: 2,
                backgroundColor: item.color || defaultColors[index % defaultColors.length],
              }}
            />
            <Text className="flex-1 text-sm text-foreground">{item.label}</Text>
            <Text className="text-sm font-semibold text-foreground">
              {((item.value / total) * 100).toFixed(1)}%
            </Text>
          </View>
        ))}
      </View>
    </View>
  );
}
