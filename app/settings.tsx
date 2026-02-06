import { Text, View, TouchableOpacity, ScrollView, Switch } from "react-native";
import { ScreenContainer } from "@/components/screen-container";
import { useColors } from "@/hooks/use-colors";
import { useRouter } from "expo-router";
import { useState } from "react";
import { useColorScheme } from "@/hooks/use-color-scheme";

export default function SettingsScreen() {
  const colors = useColors();
  const router = useRouter();
  const colorScheme = useColorScheme();
  const [notifications, setNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(colorScheme === "dark");

  return (
    <ScreenContainer className="p-4">
      <ScrollView showsVerticalScrollIndicator={false}>
        <View className="flex-row items-center justify-between mb-6">
          <View>
            <Text className="text-4xl font-bold text-foreground">Configurações</Text>
            <Text className="text-base text-muted mt-1">Personalize sua experiência</Text>
          </View>
          <TouchableOpacity
            onPress={() => router.back()}
            className="w-10 h-10 items-center justify-center rounded-lg"
            style={{ backgroundColor: colors.surface }}
          >
            <Text className="text-lg text-foreground">←</Text>
          </TouchableOpacity>
        </View>

        <View className="gap-4">
          {/* Aparência */}
          <View className="bg-surface rounded-lg p-4 border border-border">
            <Text className="text-base font-semibold text-foreground mb-4">Aparência</Text>
            <View className="flex-row items-center justify-between">
              <Text className="text-sm text-foreground">Modo Escuro</Text>
              <Switch
                value={darkMode}
                onValueChange={setDarkMode}
                trackColor={{ false: colors.border, true: colors.foreground }}
                thumbColor={darkMode ? colors.background : colors.muted}
              />
            </View>
          </View>

          {/* Notificações */}
          <View className="bg-surface rounded-lg p-4 border border-border">
            <Text className="text-base font-semibold text-foreground mb-4">Notificações</Text>
            <View className="flex-row items-center justify-between">
              <Text className="text-sm text-foreground">Ativar Notificações</Text>
              <Switch
                value={notifications}
                onValueChange={setNotifications}
                trackColor={{ false: colors.border, true: colors.foreground }}
                thumbColor={notifications ? colors.background : colors.muted}
              />
            </View>
          </View>

          {/* Sobre */}
          <View className="bg-surface rounded-lg p-4 border border-border">
            <Text className="text-base font-semibold text-foreground mb-3">Sobre</Text>
            <View className="gap-2">
              <View className="flex-row justify-between">
                <Text className="text-sm text-muted">Versão</Text>
                <Text className="text-sm font-semibold text-foreground">1.0.0</Text>
              </View>
              <View className="flex-row justify-between">
                <Text className="text-sm text-muted">Desenvolvedor</Text>
                <Text className="text-sm font-semibold text-foreground">Life Manager</Text>
              </View>
            </View>
          </View>

          {/* Dados */}
          <View className="bg-surface rounded-lg p-4 border border-border">
            <Text className="text-base font-semibold text-foreground mb-3">Dados</Text>
            <TouchableOpacity
              className="p-3 rounded-lg border"
              style={{ borderColor: colors.error }}
            >
              <Text style={{ color: colors.error }} className="font-semibold text-center text-sm">
                Limpar Todos os Dados
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
