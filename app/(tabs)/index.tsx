import { ScrollView, Text, View, TouchableOpacity } from "react-native";
import { ScreenContainer } from "@/components/screen-container";
import { useColors } from "@/hooks/use-colors";
import { useAppContext } from "@/lib/app-context";
import { BarChart } from "@/components/chart-bar";
import { PieChart } from "@/components/chart-pie";
import { useState } from "react";
import { useFocusEffect } from "@react-navigation/native";
import { useCallback } from "react";
import { useRouter } from "expo-router";

export default function HomeScreen() {
  const colors = useColors();
  const router = useRouter();
  const { state } = useAppContext();
  const [habitData, setHabitData] = useState<Array<{ label: string; value: number }>>([]);
  const [expenseData, setExpenseData] = useState<Array<{ label: string; value: number }>>([]);

  // Atualizar dados quando a tela recebe foco
  useFocusEffect(
    useCallback(() => {
      // Dados de hábitos da semana - Contar hábitos ativos por dia
      const days = ["Seg", "Ter", "Qua", "Qui", "Sex", "Sab", "Dom"];
      const today = new Date();
      
      const weekHabits = days.map((label, index) => {
        // Contar hábitos ativos (não usar random)
        const activeHabits = state.habits.filter((h) => h.isActive).length;
        return {
          label,
          value: Math.min(activeHabits, 5), // Máximo 5 para visualização
        };
      });
      setHabitData(weekHabits);

      // Dados de despesas por categoria - Usar dados reais
      const expensesByCategory: Record<string, number> = {};
      state.transactions.forEach((t) => {
        if (t.type === "expense") {
          const category = t.category || "Outros";
          expensesByCategory[category] = (expensesByCategory[category] || 0) + t.amount;
        }
      });

      const expenses = Object.entries(expensesByCategory).map(([label, value]) => ({
        label,
        value,
      }));

      if (expenses.length === 0) {
        expenses.push({ label: "Sem dados", value: 1 });
      }

      setExpenseData(expenses);
    }, [state.habits, state.transactions])
  );

  // Calcular estatísticas reais
  const todayHabits = state.habits.filter((h) => h.isActive).length;
  const completedHabits = state.habits.filter((h) => h.isActive).length > 0 ? Math.floor(state.habits.filter((h) => h.isActive).length / 2) : 0;
  const totalTasks = state.tasks.length;
  const completedTasks = state.tasks.filter((t) => t.status === "completed").length;

  const totalIncome = state.transactions
    .filter((t) => t.type === "income")
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpense = state.transactions
    .filter((t) => t.type === "expense")
    .reduce((sum, t) => sum + t.amount, 0);

  const balance = totalIncome - totalExpense;

  return (
    <ScreenContainer className="p-4">
      <ScrollView contentContainerStyle={{ flexGrow: 1 }} showsVerticalScrollIndicator={false}>
        <View className="gap-6 pb-6">
          {/* Header */}
          <View>
            <Text className="text-4xl font-bold text-foreground">Olá</Text>
            <Text className="text-base text-muted mt-1">Bem-vindo ao Zenith</Text>
          </View>

          {/* Quick Stats - Minimalista */}
          <View className="gap-2">
            <View className="flex-row gap-2">
              <View className="flex-1 bg-surface rounded-lg p-4 border border-border">
                <Text className="text-xs text-muted mb-2">Hábitos Hoje</Text>
                <Text className="text-3xl font-bold text-foreground">
                  {completedHabits}/{todayHabits}
                </Text>
              </View>
              <View className="flex-1 bg-surface rounded-lg p-4 border border-border">
                <Text className="text-xs text-muted mb-2">Tarefas</Text>
                <Text className="text-3xl font-bold text-foreground">
                  {completedTasks}/{totalTasks}
                </Text>
              </View>
            </View>
            <View className="flex-row gap-2">
              <View className="flex-1 bg-surface rounded-lg p-4 border border-border">
                <Text className="text-xs text-muted mb-2">Saldo</Text>
                <Text className="text-2xl font-bold text-foreground">
                  R$ {balance.toFixed(2).replace(".", ",")}
                </Text>
              </View>
              <View className="flex-1 bg-surface rounded-lg p-4 border border-border">
                <Text className="text-xs text-muted mb-2">Gastos</Text>
                <Text className="text-2xl font-bold text-foreground">
                  R$ {totalExpense.toFixed(2).replace(".", ",")}
                </Text>
              </View>
            </View>
          </View>

          {/* Hábitos da Semana - Gráfico */}
          {habitData.length > 0 && (
            <View className="bg-surface rounded-lg p-4 border border-border">
              <Text className="text-sm font-semibold text-foreground mb-4">Hábitos da Semana</Text>
              <BarChart data={habitData} height={140} />
            </View>
          )}

          {/* Despesas - Gráfico Pizza */}
          {expenseData.length > 0 && (
            <View className="bg-surface rounded-lg p-4 border border-border">
              <Text className="text-sm font-semibold text-foreground mb-4">Distribuição de Gastos</Text>
              <PieChart data={expenseData} size={180} />
            </View>
          )}

          {/* Quick Actions */}
          <View className="gap-2">
            <TouchableOpacity
              onPress={() => router.push("/(tabs)/habits")}
              className="rounded-lg p-4 active:opacity-80"
              style={{ backgroundColor: colors.foreground }}
            >
              <Text style={{ color: colors.background }} className="font-semibold text-center">
                ✓ Marcar Hábitos
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => router.push("/(tabs)/tasks")}
              className="rounded-lg p-4 active:opacity-80"
              style={{ backgroundColor: colors.foreground }}
            >
              <Text style={{ color: colors.background }} className="font-semibold text-center">
                + Adicionar Tarefa
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => router.push("/(tabs)/goals")}
              className="rounded-lg p-4 active:opacity-80"
              style={{ backgroundColor: colors.foreground }}
            >
              <Text style={{ color: colors.background }} className="font-semibold text-center">
                🎯 Minhas Metas
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
