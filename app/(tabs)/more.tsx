import { Text, View, TouchableOpacity, ScrollView } from "react-native";
import { ScreenContainer } from "@/components/screen-container";
import { useColors } from "@/hooks/use-colors";
import { useRouter } from "expo-router";

export default function MoreScreen() {
  const colors = useColors();
  const router = useRouter();

  const menuItems = [
    { title: "Diário", icon: "📔", route: "/diary" },
    { title: "Notas", icon: "📝", route: "/notes" },
    { title: "Produtividade", icon: "⏱️", route: "/productivity" },
    { title: "Life Tricks", icon: "💡", route: "/lifetricks" },
    { title: "Configurações", icon: "⚙️", route: "/settings" },
  ];

  return (
    <ScreenContainer className="p-4">
      <ScrollView showsVerticalScrollIndicator={false}>
        <View className="mb-6">
          <Text className="text-4xl font-bold text-foreground">Mais</Text>
          <Text className="text-base text-muted mt-1">Acesse outros recursos</Text>
        </View>

        <View className="gap-2">
          {menuItems.map((item, index) => (
            <TouchableOpacity
              key={index}
              onPress={() => router.push(item.route as any)}
              className="bg-surface rounded-lg p-4 border border-border flex-row items-center justify-between active:opacity-70"
            >
              <View className="flex-row items-center gap-3 flex-1">
                <Text className="text-2xl">{item.icon}</Text>
                <Text className="text-base font-semibold text-foreground">{item.title}</Text>
              </View>
              <Text className="text-muted">→</Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
