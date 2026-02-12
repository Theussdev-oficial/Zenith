import React, { useState } from "react";
import { View, Text, TouchableOpacity, ScrollView, ActivityIndicator, Linking } from "react-native";
import { ScreenContainer } from "@/components/screen-container";
import { useAuth } from "@/lib/auth-context";
import { useColors } from "@/hooks/use-colors";

export default function AuthScreen() {
  const { login, isLoading } = useAuth();
  const colors = useColors();
  const [isSignUp, setIsSignUp] = useState(false);

  const handleOAuthLogin = async () => {
    try {
      // Build OAuth URL
      const clientId = process.env.EXPO_PUBLIC_OAUTH_CLIENT_ID || "";
      const redirectUri = process.env.EXPO_PUBLIC_OAUTH_REDIRECT_URI || "http://localhost:8081/oauth/callback";
      const state = Math.random().toString(36).substring(7);
      
      const oauthUrl = `https://github.com/login/oauth/authorize?client_id=${clientId}&redirect_uri=${redirectUri}&state=${state}&scope=user:email`;
      
      // Open in browser
      await Linking.openURL(oauthUrl);
    } catch (error) {
      console.error("OAuth login error:", error);
    }
  };

  return (
    <ScreenContainer className="flex-1 bg-background">
      <ScrollView contentContainerStyle={{ flexGrow: 1 }} className="flex-1">
        <View className="flex-1 justify-center items-center px-6 gap-8">
          {/* Header */}
          <View className="items-center gap-3">
            <Text className="text-4xl font-bold text-foreground">Zenith</Text>
            <Text className="text-lg text-muted text-center">
              {isSignUp ? "Crie sua conta" : "Bem-vindo de volta"}
            </Text>
          </View>

          {/* OAuth Button */}
          <View className="w-full gap-4">
            <TouchableOpacity
              onPress={handleOAuthLogin}
              disabled={isLoading}
              className="w-full bg-foreground rounded-lg py-4 items-center justify-center"
              style={{ opacity: isLoading ? 0.6 : 1 }}
            >
              {isLoading ? (
                <ActivityIndicator color={colors.background} size="small" />
              ) : (
                <Text className="text-lg font-semibold text-background">
                  {isSignUp ? "Cadastrar com GitHub" : "Entrar com GitHub"}
                </Text>
              )}
            </TouchableOpacity>

            {/* Toggle Sign Up / Sign In */}
            <View className="flex-row justify-center gap-2">
              <Text className="text-base text-muted">
                {isSignUp ? "Já tem conta?" : "Não tem conta?"}
              </Text>
              <TouchableOpacity onPress={() => setIsSignUp(!isSignUp)}>
                <Text className="text-base font-semibold text-foreground">
                  {isSignUp ? "Entrar" : "Cadastrar"}
                </Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Features */}
          <View className="w-full gap-4 mt-8">
            <Text className="text-sm text-muted text-center font-semibold">
              Recursos disponíveis
            </Text>
            <View className="gap-3">
              {[
                "📊 Rastreie hábitos diários",
                "✅ Gerencie tarefas",
                "🎯 Defina e alcance metas",
                "💰 Controle suas finanças",
                "📝 Mantenha um diário",
                "⏱️ Use Pomodoro",
              ].map((feature, index) => (
                <View key={index} className="flex-row items-center gap-3">
                  <View
                    className="w-1 h-1 rounded-full"
                    style={{ backgroundColor: colors.primary }}
                  />
                  <Text className="text-sm text-foreground">{feature}</Text>
                </View>
              ))}
            </View>
          </View>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
