import { Text, View, TouchableOpacity, ScrollView } from "react-native";
import { ScreenContainer } from "@/components/screen-container";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { useColors } from "@/hooks/use-colors";

export default function MoreScreen() {
  const colors = useColors();

  const menuItems = [
    { title: "Diário", icon: "paperplane.fill", color: colors.primary },
    { title: "Financeiro", icon: "paperplane.fill", color: colors.primary },
    { title: "Notas", icon: "paperplane.fill", color: colors.primary },
    { title: "Produtividade", icon: "paperplane.fill", color: colors.primary },
    { title: "Life Tricks", icon: "paperplane.fill", color: colors.primary },
    { title: "Configurações", icon: "paperplane.fill", color: colors.primary },
  ];

  return (
    <ScreenContainer className="p-4">
      <View className="mb-6">
        <Text className="text-3xl font-bold text-foreground mb-2">Mais Opções</Text>
        <Text className="text-base text-muted">Acesse outros recursos</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <View className="gap-3">
          {menuItems.map((item, index) => (
            <TouchableOpacity
              key={index}
              className="bg-surface rounded-lg p-4 flex-row items-center justify-between active:opacity-70"
            >
              <Text className="text-foreground font-semibold flex-1">{item.title}</Text>
              <IconSymbol name="chevron.right" size={20} color={colors.muted} />
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
