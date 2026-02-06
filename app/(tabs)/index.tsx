import { ScrollView, Text, View, TouchableOpacity } from "react-native";
import { ScreenContainer } from "@/components/screen-container";
import { useColors } from "@/hooks/use-colors";
import { BarChart } from "@/components/chart-bar";
import { PieChart } from "@/components/chart-pie";

export default function HomeScreen() {
  const colors = useColors();

  const habitData = [
    { label: "Seg", value: 1 },
    { label: "Ter", value: 1 },
    { label: "Qua", value: 0 },
    { label: "Qui", value: 1 },
    { label: "Sex", value: 1 },
    { label: "Sab", value: 0 },
    { label: "Dom", value: 1 },
  ];

  const expenseData = [
    { label: "Alimentação", value: 450 },
    { label: "Transporte", value: 200 },
    { label: "Lazer", value: 150 },
    { label: "Outros", value: 100 },
  ];

  return (
    <ScreenContainer className="p-4">
      <ScrollView contentContainerStyle={{ flexGrow: 1 }} showsVerticalScrollIndicator={false}>
        <View className="gap-6 pb-6">
          {/* Header */}
          <View>
            <Text className="text-4xl font-bold text-foreground">Olá</Text>
            <Text className="text-base text-muted mt-1">Bem-vindo ao Life Manager</Text>
          </View>

          {/* Quick Stats - Minimalista */}
          <View className="gap-2">
            <View className="flex-row gap-2">
              <View className="flex-1 bg-surface rounded-lg p-4 border border-border">
                <Text className="text-xs text-muted mb-2">Hábitos Hoje</Text>
                <Text className="text-3xl font-bold text-foreground">0/7</Text>
              </View>
              <View className="flex-1 bg-surface rounded-lg p-4 border border-border">
                <Text className="text-xs text-muted mb-2">Tarefas</Text>
                <Text className="text-3xl font-bold text-foreground">0</Text>
              </View>
            </View>
            <View className="flex-row gap-2">
              <View className="flex-1 bg-surface rounded-lg p-4 border border-border">
                <Text className="text-xs text-muted mb-2">Saldo</Text>
                <Text className="text-2xl font-bold text-foreground">R$ 0,00</Text>
              </View>
              <View className="flex-1 bg-surface rounded-lg p-4 border border-border">
                <Text className="text-xs text-muted mb-2">Gastos</Text>
                <Text className="text-2xl font-bold text-foreground">R$ 0,00</Text>
              </View>
            </View>
          </View>

          {/* Hábitos da Semana - Gráfico */}
          <View className="bg-surface rounded-lg p-4 border border-border">
            <Text className="text-sm font-semibold text-foreground mb-4">Hábitos da Semana</Text>
            <BarChart data={habitData} height={120} />
          </View>

          {/* Despesas - Gráfico Pizza */}
          <View className="bg-surface rounded-lg p-4 border border-border">
            <Text className="text-sm font-semibold text-foreground mb-4">Distribuição de Gastos</Text>
            <PieChart data={expenseData} size={150} />
          </View>

          {/* Quick Actions */}
          <View className="gap-2">
            <TouchableOpacity
              className="bg-foreground rounded-lg p-4 active:opacity-80"
              style={{ backgroundColor: colors.foreground }}
            >
              <Text className="text-background font-semibold text-center">✓ Marcar Hábitos</Text>
            </TouchableOpacity>
            <TouchableOpacity
              className="bg-foreground rounded-lg p-4 active:opacity-80"
              style={{ backgroundColor: colors.foreground }}
            >
              <Text className="text-background font-semibold text-center">+ Adicionar Tarefa</Text>
            </TouchableOpacity>
            <TouchableOpacity
              className="bg-foreground rounded-lg p-4 active:opacity-80"
              style={{ backgroundColor: colors.foreground }}
            >
              <Text className="text-background font-semibold text-center">📝 Escrever Diário</Text>
            </TouchableOpacity>
          </View>

          {/* Dica do Dia */}
          <View className="bg-surface rounded-lg p-4 border border-border">
            <Text className="text-xs text-muted mb-2">Dica do Dia</Text>
            <Text className="text-sm text-foreground leading-relaxed font-medium">
              "O sucesso é a soma de pequenos esforços repetidos dia após dia."
            </Text>
          </View>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
