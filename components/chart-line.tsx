import { View, Text } from "react-native";
import Svg, { Polyline, Circle, Line, Text as SvgText } from "react-native-svg";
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

  if (!data || data.length < 2) {
    return (
      <View className="items-center justify-center" style={{ height }}>
        <Text className="text-muted">Dados insuficientes</Text>
      </View>
    );
  }

  const maxValue = Math.max(...data.map((d) => d.value || 0), 1);
  const minValue = Math.min(...data.map((d) => d.value || 0), 0);
  const range = maxValue - minValue || 1;

  const width = 300;
  const chartHeight = height - 40;
  const padding = 30;
  const graphWidth = width - padding * 2;
  const graphHeight = chartHeight - padding * 2;

  // Calcular pontos
  const points = data.map((item, index) => {
    const x = padding + (index / (data.length - 1)) * graphWidth;
    const y = chartHeight - padding - ((item.value - minValue) / range) * graphHeight;
    return { x, y, ...item };
  });

  // Criar polyline
  const polylinePoints = points.map((p) => `${p.x},${p.y}`).join(" ");

  return (
    <View className="w-full items-center" style={{ height }}>
      <Svg width={width} height={chartHeight} viewBox={`0 0 ${width} ${chartHeight}`}>
        {/* Grid horizontal */}
        {[0, 0.25, 0.5, 0.75, 1].map((ratio, i) => {
          const y = chartHeight - padding - graphHeight * ratio;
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

        {/* Linha */}
        <Polyline
          points={polylinePoints}
          fill="none"
          stroke={colors.foreground}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Pontos */}
        {points.map((point, index) => (
          <Circle
            key={`point-${index}`}
            cx={point.x}
            cy={point.y}
            r="3"
            fill={colors.foreground}
          />
        ))}

        {/* Labels */}
        {points.map((point, index) => (
          <SvgText
            key={`label-${index}`}
            x={point.x}
            y={chartHeight - padding + 20}
            textAnchor="middle"
            fontSize="11"
            fill={colors.muted}
          >
            {point.label}
          </SvgText>
        ))}
      </Svg>
    </View>
  );
}
