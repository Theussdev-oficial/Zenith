import { ScrollView, Text, View, TouchableOpacity, Switch, Alert } from "react-native";
import { ScreenContainer } from "@/components/screen-container";
import { useColors } from "@/hooks/use-colors";
import { useRouter } from "expo-router";
import { useState, useEffect } from "react";
import { useAppContext } from "@/lib/app-context";
import { useThemeContext } from "@/lib/theme-provider";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function SettingsScreen() {
  const colors = useColors();
  const router = useRouter();
  const { state, dispatch } = useAppContext();
  const { colorScheme, setColorScheme } = useThemeContext();
  const [notifications, setNotifications] = useState(state.settings.notificationsEnabled);
  const [dailyReminder, setDailyReminder] = useState(state.settings.dailyReminder);

  const handleNotificationsChange = (value: boolean) => {
    setNotifications(value);
    dispatch({
      type: "SET_SETTINGS",
      payload: {
        ...state.settings,
        notificationsEnabled: value,
      },
    } as any);
  };

  const handleDarkModeChange = (value: boolean) => {
    const newTheme = value ? "dark" : "light";
    setColorScheme(newTheme);
    dispatch({
      type: "SET_SETTINGS",
      payload: {
        ...state.settings,
        theme: newTheme,
      },
    } as any);
  };

  const handleDailyReminderChange = (value: boolean) => {
    setDailyReminder(value);
    dispatch({
      type: "SET_SETTINGS",
      payload: {
        ...state.settings,
        dailyReminder: value,
      },
    } as any);
  };

  const handleClearData = () => {
    Alert.alert(
      "Limpar Todos os Dados",
      "Tem certeza? Esta ação não pode ser desfeita.",
      [
        { text: "Cancelar", onPress: () => {}, style: "cancel" },
        {
          text: "Limpar",
          onPress: async () => {
            try {
              await AsyncStorage.clear();
              dispatch({ 
                type: "LOAD_ALL_DATA", 
                payload: {
                  habits: [],
                  tasks: [],
                  goals: [],
                  diaryEntries: [],
                  notes: [],
                  transactions: [],
                  budgets: [],
                  productivitySessions: [],
                  pomodoroSessions: [],
                  memories: [],
                  settings: {
                    theme: "auto",
                    currency: "BRL",
                    language: "pt-BR",
                    notificationsEnabled: true,
                    dailyReminder: true,
                    reminderTime: "09:00",
                    autoBackup: true,
                    backupFrequency: "weekly",
                  },
                  isLoading: false,
                }
              } as any);
              Alert.alert("Sucesso", "Todos os dados foram limpos!");
              router.back();
            } catch (error) {
              Alert.alert("Erro", "Não foi possível limpar os dados");
            }
          },
          style: "destructive",
        },
      ]
    );
  };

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
            <Text className="text-base font-semibold text-foreground mb-4">🎨 Aparência</Text>
            <View className="gap-3">
              <View className="flex-row items-center justify-between">
                <Text className="text-sm text-foreground">Modo Escuro</Text>
                <Switch
                  value={colorScheme === "dark"}
                  onValueChange={handleDarkModeChange}
                  trackColor={{ false: colors.border, true: colors.primary }}
                  thumbColor={colorScheme === "dark" ? colors.primary : colors.border}
                />
              </View>
            </View>
          </View>

          {/* Notificações */}
          <View className="bg-surface rounded-lg p-4 border border-border">
            <Text className="text-base font-semibold text-foreground mb-4">🔔 Notificações</Text>
            <View className="gap-3">
              <View className="flex-row items-center justify-between">
                <Text className="text-sm text-foreground">Ativar Notificações</Text>
                <Switch
                  value={notifications}
                  onValueChange={handleNotificationsChange}
                  trackColor={{ false: colors.border, true: colors.primary }}
                  thumbColor={notifications ? colors.primary : colors.border}
                />
              </View>
              <View className="flex-row items-center justify-between">
                <Text className="text-sm text-foreground">Lembrete Diário</Text>
                <Switch
                  value={dailyReminder}
                  onValueChange={handleDailyReminderChange}
                  trackColor={{ false: colors.border, true: colors.primary }}
                  thumbColor={dailyReminder ? colors.primary : colors.border}
                />
              </View>
            </View>
          </View>

          {/* Sobre */}
          <View className="bg-surface rounded-lg p-4 border border-border">
            <Text className="text-base font-semibold text-foreground mb-4">ℹ️ Sobre</Text>
            <View className="gap-2">
              <View className="flex-row justify-between">
                <Text className="text-sm text-muted">Versão</Text>
                <Text className="text-sm text-foreground font-semibold">1.0.0</Text>
              </View>
              <View className="flex-row justify-between">
                <Text className="text-sm text-muted">Desenvolvedor</Text>
                <Text className="text-sm text-foreground font-semibold">Matheus P. F. Santana</Text>
              </View>
              <View className="flex-row justify-between mt-2">
                <TouchableOpacity className="flex-1 bg-foreground rounded-lg py-2 mr-2 items-center">
                  <Text className="text-sm font-semibold text-background">GitHub</Text>
                </TouchableOpacity>
                <TouchableOpacity className="flex-1 bg-foreground rounded-lg py-2 ml-2 items-center">
                  <Text className="text-sm font-semibold text-background">LinkedIn</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>

          {/* Dados */}
          <View className="bg-surface rounded-lg p-4 border border-border">
            <Text className="text-base font-semibold text-foreground mb-4">💾 Dados</Text>
            <TouchableOpacity
              onPress={handleClearData}
              className="bg-error rounded-lg py-3 items-center"
            >
              <Text className="text-sm font-semibold text-background">Limpar Todos os Dados</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
