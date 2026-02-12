import React from "react";
import { View, Text, TouchableOpacity, ScrollView, ActivityIndicator } from "react-native";
import { ScreenContainer } from "@/components/screen-container";
import { useHabits, useTasks, useGoals, useTransactions } from "@/hooks/use-api";
import { useColors } from "@/hooks/use-colors";
import { useAuth } from "@/lib/auth-context";
import { router } from "expo-router";

export default function HomeScreen() {
  const colors = useColors();
  const { user, logout } = useAuth();
  const { habits, isLoading: habitsLoading } = useHabits();
  const { tasks, isLoading: tasksLoading } = useTasks();
  const { goals, isLoading: goalsLoading } = useGoals();
  const { transactions, isLoading: transactionsLoading } = useTransactions();

  const isLoading = habitsLoading || tasksLoading || goalsLoading || transactionsLoading;

  // Calculate stats
  const completedTasks = tasks.filter((t: any) => t.completed).length;
  const totalIncome = transactions
    .filter((t: any) => t.type === "income")
    .reduce((sum: number, t: any) => sum + parseFloat(t.amount || 0), 0);
  const totalExpense = transactions
    .filter((t: any) => t.type === "expense")
    .reduce((sum: number, t: any) => sum + parseFloat(t.amount || 0), 0);

  const handleLogout = async () => {
    try {
      await logout();
      router.replace("/auth");
    } catch (error) {
      console.error("Logout error:", error);
    }
  };

  return (
    <ScreenContainer className="flex-1 bg-background">
      <ScrollView contentContainerStyle={{ flexGrow: 1 }} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View className="px-4 pt-4 pb-6 border-b border-border">
          <View className="flex-row justify-between items-center mb-4">
            <View>
              <Text className="text-3xl font-bold text-foreground">Olá, {user?.name || "Usuário"}</Text>
              <Text className="text-sm text-muted mt-1">Bem-vindo ao Zenith</Text>
            </View>
            <TouchableOpacity
              onPress={handleLogout}
              className="px-4 py-2 bg-surface border border-border rounded-lg"
            >
              <Text className="text-sm font-semibold text-foreground">Sair</Text>
            </TouchableOpacity>
          </View>
        </View>

        {isLoading ? (
          <View className="flex-1 justify-center items-center">
            <ActivityIndicator size="large" color={colors.primary} />
          </View>
        ) : (
          <View className="px-4 py-6 gap-6">
            {/* Stats Grid */}
            <View className="gap-3">
              <Text className="text-lg font-bold text-foreground">Resumo do Dia</Text>
              <View className="flex-row gap-3">
                <View className="flex-1 bg-surface rounded-lg p-4 border border-border">
                  <Text className="text-2xl font-bold text-foreground">{habits.length}</Text>
                  <Text className="text-xs text-muted mt-1">Hábitos</Text>
                </View>
                <View className="flex-1 bg-surface rounded-lg p-4 border border-border">
                  <Text className="text-2xl font-bold text-foreground">{completedTasks}/{tasks.length}</Text>
                  <Text className="text-xs text-muted mt-1">Tarefas</Text>
                </View>
                <View className="flex-1 bg-surface rounded-lg p-4 border border-border">
                  <Text className="text-2xl font-bold text-foreground">{goals.length}</Text>
                  <Text className="text-xs text-muted mt-1">Metas</Text>
                </View>
              </View>
            </View>

            {/* Financial Summary */}
            <View className="gap-3">
              <Text className="text-lg font-bold text-foreground">Finanças</Text>
              <View className="bg-surface rounded-lg p-4 border border-border gap-3">
                <View className="flex-row justify-between items-center">
                  <Text className="text-muted">Receitas</Text>
                  <Text className="text-lg font-bold text-success">R$ {totalIncome.toFixed(2)}</Text>
                </View>
                <View className="h-px bg-border" />
                <View className="flex-row justify-between items-center">
                  <Text className="text-muted">Despesas</Text>
                  <Text className="text-lg font-bold text-error">R$ {totalExpense.toFixed(2)}</Text>
                </View>
                <View className="h-px bg-border" />
                <View className="flex-row justify-between items-center">
                  <Text className="text-muted font-semibold">Saldo</Text>
                  <Text className={`text-lg font-bold ${totalIncome - totalExpense >= 0 ? "text-success" : "text-error"}`}>
                    R$ {(totalIncome - totalExpense).toFixed(2)}
                  </Text>
                </View>
              </View>
            </View>

            {/* Quick Actions */}
            <View className="gap-3">
              <Text className="text-lg font-bold text-foreground">Ações Rápidas</Text>
              <View className="flex-row gap-3 flex-wrap">
                {[
                  { name: "Hábitos", icon: "📊", route: "/habits" },
                  { name: "Tarefas", icon: "✅", route: "/tasks" },
                  { name: "Metas", icon: "🎯", route: "/goals" },
                  { name: "Finanças", icon: "💰", route: "/transactions" },
                  { name: "Diário", icon: "📝", route: "/diary" },
                  { name: "Pomodoro", icon: "⏱️", route: "/pomodoro" },
                ].map((action) => (
                  <TouchableOpacity
                    key={action.name}
                    onPress={() => router.push(action.route as any)}
                    className="flex-1 bg-surface rounded-lg p-3 border border-border items-center gap-2 min-w-[45%]"
                  >
                    <Text className="text-2xl">{action.icon}</Text>
                    <Text className="text-xs font-semibold text-foreground text-center">{action.name}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            {/* Recent Activity */}
            {tasks.length > 0 && (
              <View className="gap-3">
                <Text className="text-lg font-bold text-foreground">Tarefas Pendentes</Text>
                <View className="gap-2">
                  {tasks
                    .filter((t: any) => !t.completed)
                    .slice(0, 3)
                    .map((task: any) => (
                      <View key={task.id} className="bg-surface rounded-lg p-3 border border-border">
                        <Text className="text-sm font-semibold text-foreground">{task.title}</Text>
                        <Text className="text-xs text-muted mt-1">{task.description}</Text>
                      </View>
                    ))}
                </View>
              </View>
            )}
          </View>
        )}
      </ScrollView>
    </ScreenContainer>
  );
}
