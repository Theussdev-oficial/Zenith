import { Text, View, TouchableOpacity, ScrollView } from "react-native";
import { ScreenContainer } from "@/components/screen-container";
import { useColors } from "@/hooks/use-colors";
import { useRouter } from "expo-router";

export default function ProductivityScreen() {
  const colors = useColors();
  const router = useRouter();

  const tips = [
    {
      title: "Técnica Pomodoro",
      description: "Trabalhe 25 minutos, descanse 5. Repita 4 vezes, depois descanse 15 minutos.",
      icon: "⏱️",
    },
    {
      title: "Matriz de Eisenhower",
      description: "Categorize tarefas por urgência e importância para priorizar melhor.",
      icon: "📊",
    },
    {
      title: "Regra dos 2 Minutos",
      description: "Se uma tarefa leva menos de 2 minutos, faça agora. Não deixe para depois.",
      icon: "⚡",
    },
    {
      title: "Time Blocking",
      description: "Divida seu dia em blocos de tempo para cada atividade importante.",
      icon: "📅",
    },
    {
      title: "Método GTD",
      description: "Capture tudo, processe, organize, revise e execute suas tarefas.",
      icon: "✅",
    },
    {
      title: "Regra 80/20",
      description: "20% do seu esforço gera 80% dos resultados. Foque no essencial.",
      icon: "🎯",
    },
  ];

  return (
    <ScreenContainer className="p-4">
      <ScrollView showsVerticalScrollIndicator={false}>
        <View className="flex-row items-center justify-between mb-6">
          <View>
            <Text className="text-4xl font-bold text-foreground">Produtividade</Text>
            <Text className="text-base text-muted mt-1">Dicas e técnicas</Text>
          </View>
          <TouchableOpacity
            onPress={() => router.back()}
            className="w-10 h-10 items-center justify-center rounded-lg"
            style={{ backgroundColor: colors.surface }}
          >
            <Text className="text-lg text-foreground">←</Text>
          </TouchableOpacity>
        </View>

        <View className="gap-3">
          {tips.map((tip, index) => (
            <View
              key={index}
              className="bg-surface rounded-lg p-4 border border-border"
            >
              <View className="flex-row items-start gap-3">
                <Text className="text-2xl">{tip.icon}</Text>
                <View className="flex-1">
                  <Text className="text-base font-semibold text-foreground">{tip.title}</Text>
                  <Text className="text-sm text-muted mt-1 leading-relaxed">
                    {tip.description}
                  </Text>
                </View>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
