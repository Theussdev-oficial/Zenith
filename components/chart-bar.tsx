import { View, Text } from "react-native";
import { useColors } from "@/hooks/use-colors";

interface BarChartProps {
  data: Array<{
    label: string;
    value: number;
    maxValue?: number;
  }>;
  height?: number;
}

export function BarChart({ data, height = 200 }: BarChartProps) {
  const colors = useColors();
  const maxValue = Math.max(...data.map((d) => d.maxValue || d.value), 1);

  return (
    <View className="w-full" style={{ height }}>
      <View className="flex-1 flex-row items-flex-end justify-around gap-2">
        {data.map((item, index) => {
          const percentage = (item.value / maxValue) * 100;
          return (
            <View key={index} className="flex-1 items-center justify-end">
              <View
                className="w-full rounded-t-lg"
                style={{
                  height: `${percentage}%`,
                  backgroundColor: colors.foreground,
                }}
              />
              <Text className="text-xs text-muted mt-2 text-center">{item.label}</Text>
              <Text className="text-xs font-semibold text-foreground">{item.value}</Text>
            </View>
          );
        })}
      </View>
    </View>
  );
}
