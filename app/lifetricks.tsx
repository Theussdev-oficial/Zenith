import { Text, View, TouchableOpacity, ScrollView } from "react-native";
import { ScreenContainer } from "@/components/screen-container";
import { useColors } from "@/hooks/use-colors";
import { useRouter } from "expo-router";

export default function LifeTricksScreen() {
  const colors = useColors();
  const router = useRouter();

  const tricks = [
    {
      title: "Comece o Dia com Água",
      description: "Beba um copo de água assim que acordar para hidratar seu corpo.",
      icon: "💧",
    },
    {
      title: "Faça Listas",
      description: "Escrever suas tarefas ajuda a organizar a mente e reduz ansiedade.",
      icon: "📝",
    },
    {
      title: "Durma Bem",
      description: "7-9 horas de sono melhoram produtividade, humor e saúde.",
      icon: "😴",
    },
    {
      title: "Meditação Diária",
      description: "10 minutos de meditação reduzem estresse e aumentam foco.",
      icon: "🧘",
    },
    {
      title: "Exercício Regular",
      description: "30 minutos de atividade física diária melhora saúde mental e física.",
      icon: "💪",
    },
    {
      title: "Limite Redes Sociais",
      description: "Reduza tempo em redes sociais para melhorar concentração e bem-estar.",
      icon: "📱",
    },
    {
      title: "Gratidão Diária",
      description: "Listar 3 coisas pelas quais é grato aumenta felicidade.",
      icon: "🙏",
    },
    {
      title: "Refeições Saudáveis",
      description: "Comer bem fornece energia e melhora o funcionamento do cérebro.",
      icon: "🥗",
    },
  ];

  return (
    <ScreenContainer className="p-4">
      <ScrollView showsVerticalScrollIndicator={false}>
        <View className="flex-row items-center justify-between mb-6">
          <View>
            <Text className="text-4xl font-bold text-foreground">Life Tricks</Text>
            <Text className="text-base text-muted mt-1">Hábitos para melhor viver</Text>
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
          {tricks.map((trick, index) => (
            <View
              key={index}
              className="bg-surface rounded-lg p-4 border border-border"
            >
              <View className="flex-row items-start gap-3">
                <Text className="text-2xl">{trick.icon}</Text>
                <View className="flex-1">
                  <Text className="text-base font-semibold text-foreground">{trick.title}</Text>
                  <Text className="text-sm text-muted mt-1 leading-relaxed">
                    {trick.description}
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
