import { ScrollView, Text, View, TouchableOpacity } from "react-native";
import Animated, { FadeInDown, FadeInUp } from "react-native-reanimated";
import { ScreenContainer } from "@/components/screen-container";
import { Card } from "@/components/card";
import { useColors } from "@/hooks/use-colors";
import { useAuth } from "@/lib/auth-context";
import { router } from "expo-router";
import * as Haptics from "expo-haptics";

export default function HomeScreen() {
  const colors = useColors();
  const { user, logout } = useAuth();

  const handleLogout = async () => {
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    await logout();
    router.replace("/auth/login");
  };

  const features = [
    { name: "Hábitos", icon: "📊", route: "/habits", color: "from-blue-500 to-blue-600" },
    { name: "Tarefas", icon: "✅", route: "/tasks", color: "from-green-500 to-green-600" },
    { name: "Metas", icon: "🎯", route: "/goals", color: "from-purple-500 to-purple-600" },
    { name: "Finanças", icon: "💰", route: "/transactions", color: "from-yellow-500 to-yellow-600" },
    { name: "Diário", icon: "📝", route: "/diary", color: "from-pink-500 to-pink-600" },
    { name: "Notas", icon: "📌", route: "/notes", color: "from-indigo-500 to-indigo-600" },
  ];

  return (
    <ScreenContainer className="flex-1 bg-background">
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ flexGrow: 1 }}>
        {/* Header */}
        <Animated.View entering={FadeInDown.delay(100)} className="px-6 pt-6 pb-4">
          <View className="flex-row justify-between items-start">
            <View className="flex-1">
              <Text className="text-4xl font-bold text-foreground">Bem-vindo,</Text>
              <Text className="text-2xl font-bold text-primary mt-1">{user?.name || "Usuário"}</Text>
              <Text className="text-sm text-muted mt-2">Organize sua vida e alcance seus objetivos</Text>
            </View>
            <TouchableOpacity
              onPress={handleLogout}
              className="w-10 h-10 rounded-full bg-surface border border-border items-center justify-center"
            >
              <Text className="text-lg">👤</Text>
            </TouchableOpacity>
          </View>
        </Animated.View>

        {/* Stats */}
        <Animated.View entering={FadeInUp.delay(150)} className="px-6 py-4 gap-3">
          <View className="flex-row gap-3">
            <Card className="flex-1">
              <View className="gap-2">
                <Text className="text-3xl">📊</Text>
                <Text className="text-2xl font-bold text-foreground">0</Text>
                <Text className="text-xs text-muted">Hábitos Hoje</Text>
              </View>
            </Card>
            <Card className="flex-1">
              <View className="gap-2">
                <Text className="text-3xl">✅</Text>
                <Text className="text-2xl font-bold text-foreground">0</Text>
                <Text className="text-xs text-muted">Tarefas</Text>
              </View>
            </Card>
            <Card className="flex-1">
              <View className="gap-2">
                <Text className="text-3xl">🎯</Text>
                <Text className="text-2xl font-bold text-foreground">0</Text>
                <Text className="text-xs text-muted">Metas</Text>
              </View>
            </Card>
          </View>
        </Animated.View>

        {/* Quick Access */}
        <Animated.View entering={FadeInUp.delay(200)} className="px-6 py-4">
          <Text className="text-lg font-bold text-foreground mb-4">Acesso Rápido</Text>
          <View className="gap-3">
            {features.map((feature, index) => (
              <Animated.View key={feature.name} entering={FadeInUp.delay(250 + index * 50)}>
                <TouchableOpacity
                  onPress={() => {
                    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                    router.push(feature.route as any);
                  }}
                  className="flex-row items-center gap-4 bg-surface border border-border rounded-2xl p-4 active:opacity-70"
                >
                  <View className="w-12 h-12 bg-primary/10 rounded-xl items-center justify-center">
                    <Text className="text-2xl">{feature.icon}</Text>
                  </View>
                  <View className="flex-1">
                    <Text className="font-semibold text-foreground">{feature.name}</Text>
                    <Text className="text-xs text-muted mt-1">Gerencie seus {feature.name.toLowerCase()}</Text>
                  </View>
                  <Text className="text-lg text-muted">→</Text>
                </TouchableOpacity>
              </Animated.View>
            ))}
          </View>
        </Animated.View>

        {/* Tips */}
        <Animated.View entering={FadeInUp.delay(400)} className="px-6 py-4 pb-8">
          <Card className="gap-3 bg-primary/5 border-primary/20">
            <View className="flex-row gap-3">
              <Text className="text-2xl">💡</Text>
              <View className="flex-1">
                <Text className="font-semibold text-foreground">Dica do Dia</Text>
                <Text className="text-xs text-muted mt-1">Comece seu dia criando uma lista de tarefas para manter o foco</Text>
              </View>
            </View>
          </Card>
        </Animated.View>
      </ScrollView>
    </ScreenContainer>
  );
}
