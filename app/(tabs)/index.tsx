import { ScrollView, Text, View, TouchableOpacity } from "react-native";
import { ScreenContainer } from "@/components/screen-container";
import { useColors } from "@/hooks/use-colors";

export default function HomeScreen() {
  const colors = useColors();

  return (
    <ScreenContainer className="p-4">
      <ScrollView contentContainerStyle={{ flexGrow: 1 }} showsVerticalScrollIndicator={false}>
        <View className="gap-6">
          {/* Header */}
          <View className="gap-1">
            <Text className="text-3xl font-bold text-foreground">Olá! 👋</Text>
            <Text className="text-base text-muted">Bem-vindo ao Life Manager</Text>
          </View>

          {/* Quick Stats */}
          <View className="gap-3">
            <View className="flex-row gap-3">
              <View className="flex-1 bg-surface rounded-lg p-4">
                <Text className="text-sm text-muted mb-1">Hábitos Hoje</Text>
                <Text className="text-2xl font-bold text-primary">0/0</Text>
              </View>
              <View className="flex-1 bg-surface rounded-lg p-4">
                <Text className="text-sm text-muted mb-1">Tarefas</Text>
                <Text className="text-2xl font-bold text-primary">0</Text>
              </View>
            </View>
            <View className="flex-row gap-3">
              <View className="flex-1 bg-surface rounded-lg p-4">
                <Text className="text-sm text-muted mb-1">Saldo</Text>
                <Text className="text-2xl font-bold text-success">R$ 0,00</Text>
              </View>
              <View className="flex-1 bg-surface rounded-lg p-4">
                <Text className="text-sm text-muted mb-1">Gastos Hoje</Text>
                <Text className="text-2xl font-bold text-error">R$ 0,00</Text>
              </View>
            </View>
          </View>

          {/* Quick Actions */}
          <View>
            <Text className="text-lg font-semibold text-foreground mb-3">Ações Rápidas</Text>
            <View className="gap-2">
              <TouchableOpacity className="bg-primary rounded-lg p-4 active:opacity-80">
                <Text className="text-background font-semibold text-center">✓ Marcar Hábitos</Text>
              </TouchableOpacity>
              <TouchableOpacity className="bg-primary rounded-lg p-4 active:opacity-80">
                <Text className="text-background font-semibold text-center">+ Adicionar Tarefa</Text>
              </TouchableOpacity>
              <TouchableOpacity className="bg-primary rounded-lg p-4 active:opacity-80">
                <Text className="text-background font-semibold text-center">📝 Escrever Diário</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Motivational Quote */}
          <View className="bg-surface rounded-lg p-4 border border-border">
            <Text className="text-sm text-muted mb-2">Dica do Dia</Text>
            <Text className="text-base text-foreground font-semibold leading-relaxed">
              "O sucesso é a soma de pequenos esforços repetidos dia após dia." - Robert Collier
            </Text>
          </View>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
