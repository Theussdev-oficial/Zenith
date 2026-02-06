import { View, Text } from "react-native";
import Svg, { Rect, Line, Text as SvgText } from "react-native-svg";
import { useColors } from "@/hooks/use-colors";

interface BarChartProps {
  data: Array<{
    label: string;
    value: number;
  }>;
  height?: number;
}

export function BarChart({ data, height = 200 }: BarChartProps) {
  const colors = useColors();

  if (!data || data.length === 0) {
    return (
      <View className="items-center justify-center" style={{ height }}>
        <Text className="text-muted">Sem dados</Text>
      </View>
    );
  }

  const maxValue = Math.max(...data.map((d) => d.value || 0), 1);
  const padding = 40;
  const width = 300;
  const chartHeight = height - 40;
  const barWidth = (width - padding * 2) / data.length;
  const barSpacing = barWidth * 0.8;

  // Cores para as barras (alternando entre preto e cinza)
  const barColors = [colors.foreground, colors.muted];

  return (
    <View className="w-full items-center" style={{ height }}>
      <Svg width={width} height={chartHeight} viewBox={`0 0 ${width} ${chartHeight}`}>
        {/* Grid horizontal */}
        {[0, 0.25, 0.5, 0.75, 1].map((ratio, i) => {
          const y = chartHeight - padding - (chartHeight - padding) * ratio;
          return (
            <Line
              key={`grid-${i}`}
              x1={padding}
              y1={y}
              x2={width - padding}
              y2={y}
              stroke={colors.border}
              strokeWidth="0.5"
              opacity="0.3"
            />
          );
        })}

        {/* Eixos */}
        <Line
          x1={padding}
          y1={padding}
          x2={padding}
          y2={chartHeight - padding}
          stroke={colors.border}
          strokeWidth="1"
        />
        <Line
          x1={padding}
          y1={chartHeight - padding}
          x2={width - padding}
          y2={chartHeight - padding}
          stroke={colors.border}
          strokeWidth="1"
        />

        {/* Barras */}
        {data.map((item, index) => {
          const barHeight = ((item.value || 0) / maxValue) * (chartHeight - padding * 1.5);
          const x = padding + index * barWidth + (barWidth - barSpacing) / 2;
          const y = chartHeight - padding - barHeight;
          const barColor = barColors[index % barColors.length];

          return (
            <Rect
              key={`bar-${index}`}
              x={x}
              y={y}
              width={barSpacing}
              height={barHeight}
              fill={barColor}
              rx="4"
            />
          );
        })}

        {/* Labels */}
        {data.map((item, index) => {
          const x = padding + index * barWidth + barWidth / 2;
          const y = chartHeight - padding + 20;

          return (
            <SvgText
              key={`label-${index}`}
              x={x}
              y={y}
              textAnchor="middle"
              fontSize="12"
              fill={colors.muted}
            >
              {item.label}
            </SvgText>
          );
        })}

        {/* Valores */}
        {data.map((item, index) => {
          const barHeight = ((item.value || 0) / maxValue) * (chartHeight - padding * 1.5);
          const x = padding + index * barWidth + barWidth / 2;
          const y = chartHeight - padding - barHeight - 10;

          return (
            <SvgText
              key={`value-${index}`}
              x={x}
              y={y}
              textAnchor="middle"
              fontSize="11"
              fontWeight="bold"
              fill={colors.foreground}
            >
              {item.value}
            </SvgText>
          );
        })}
      </Svg>
    </View>
  );
}
