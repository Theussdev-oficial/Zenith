import { Text, View, TouchableOpacity, ScrollView, Switch, Alert } from "react-native";
import { ScreenContainer } from "@/components/screen-container";
import { useColors } from "@/hooks/use-colors";
import { useRouter } from "expo-router";
import { useState, useEffect } from "react";
import { useAppContext } from "@/lib/app-context";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function SettingsScreen() {
  const colors = useColors();
  const router = useRouter();
  const { state, dispatch } = useAppContext();
  const [notifications, setNotifications] = useState(state.settings.notificationsEnabled);
  const [darkMode, setDarkMode] = useState(state.settings.theme === "dark");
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
    setDarkMode(value);
    dispatch({
      type: "SET_SETTINGS",
      payload: {
        ...state.settings,
        theme: value ? "dark" : "light",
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
              dispatch({ type: "LOAD_ALL_DATA", payload: undefined } as any);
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
                  value={darkMode}
                  onValueChange={handleDarkModeChange}
                  trackColor={{ false: colors.border, true: colors.foreground }}
                  thumbColor={darkMode ? colors.background : colors.muted}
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
                  trackColor={{ false: colors.border, true: colors.foreground }}
                  thumbColor={notifications ? colors.background : colors.muted}
                />
              </View>
              <View className="flex-row items-center justify-between">
                <Text className="text-sm text-foreground">Lembrete Diário</Text>
                <Switch
                  value={dailyReminder}
                  onValueChange={handleDailyReminderChange}
                  trackColor={{ false: colors.border, true: colors.foreground }}
                  thumbColor={dailyReminder ? colors.background : colors.muted}
                  disabled={!notifications}
                />
              </View>
              {dailyReminder && (
                <View className="mt-2 p-2 rounded bg-surface border border-border">
                  <Text className="text-xs text-muted">
                    ⏰ Horário do Lembrete: {state.settings.reminderTime}
                  </Text>
                </View>
              )}
            </View>
          </View>

          {/* Preferências */}
          <View className="bg-surface rounded-lg p-4 border border-border">
            <Text className="text-base font-semibold text-foreground mb-4">⚙️ Preferências</Text>
            <View className="gap-2">
              <View className="flex-row justify-between items-center">
                <Text className="text-sm text-foreground">Moeda</Text>
                <Text className="text-sm font-semibold text-foreground">{state.settings.currency}</Text>
              </View>
              <View className="flex-row justify-between items-center">
                <Text className="text-sm text-foreground">Idioma</Text>
                <Text className="text-sm font-semibold text-foreground">Português (BR)</Text>
              </View>
              <View className="flex-row justify-between items-center">
                <Text className="text-sm text-foreground">Backup Automático</Text>
                <Text className="text-sm font-semibold text-foreground">
                  {state.settings.autoBackup ? "Ativado" : "Desativado"}
                </Text>
              </View>
            </View>
          </View>

          {/* Sobre */}
          <View className="bg-surface rounded-lg p-4 border border-border">
            <Text className="text-base font-semibold text-foreground mb-3">ℹ️ Sobre</Text>
            <View className="gap-2">
              <View className="flex-row justify-between">
                <Text className="text-sm text-muted">Aplicativo</Text>
                <Text className="text-sm font-semibold text-foreground">Life Manager</Text>
              </View>
              <View className="flex-row justify-between">
                <Text className="text-sm text-muted">Versão</Text>
                <Text className="text-sm font-semibold text-foreground">1.0.0</Text>
              </View>
              <View className="flex-row justify-between">
                <Text className="text-sm text-muted">Desenvolvido por</Text>
                <Text className="text-sm font-semibold text-foreground">Manus</Text>
              </View>
            </View>
          </View>

          {/* Dados */}
          <View className="bg-surface rounded-lg p-4 border border-border mb-6">
            <Text className="text-base font-semibold text-foreground mb-3">🗑️ Dados</Text>
            <TouchableOpacity
              onPress={handleClearData}
              className="p-3 rounded-lg border active:opacity-80"
              style={{ borderColor: colors.error, backgroundColor: `${colors.error}15` }}
            >
              <Text style={{ color: colors.error }} className="font-semibold text-center text-sm">
                Limpar Todos os Dados
              </Text>
            </TouchableOpacity>
            <Text className="text-xs text-muted mt-2 text-center">
              ⚠️ Esta ação não pode ser desfeita
            </Text>
          </View>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
