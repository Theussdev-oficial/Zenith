import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, ScrollView } from "react-native";
import Animated, { FadeInDown, FadeInUp } from "react-native-reanimated";
import { ScreenContainer } from "@/components/screen-container";
import { useColors } from "@/hooks/use-colors";
import * as Haptics from "expo-haptics";

export default function LoginScreen({ navigation }: any) {
  const colors = useColors();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    // TODO: Implement login logic
  };

  return (
    <ScreenContainer className="flex-1 bg-background">
      <ScrollView contentContainerStyle={{ flexGrow: 1 }} showsVerticalScrollIndicator={false}>
        <View className="flex-1 justify-between px-6 py-12">
          {/* Header */}
          <Animated.View entering={FadeInDown.delay(100)} className="gap-2">
            <Text className="text-xs text-muted uppercase tracking-widest">Bem-vindo</Text>
            <Text className="text-4xl font-black text-foreground">Foco no{"\n"}Progresso.</Text>
          </Animated.View>

          {/* Form */}
          <Animated.View entering={FadeInUp.delay(200)} className="gap-6">
            <View className="gap-4">
              <View>
                <Text className="text-xs text-muted uppercase tracking-widest mb-2">Email</Text>
                <TextInput
                  placeholder="seu@email.com"
                  placeholderTextColor={colors.muted}
                  value={email}
                  onChangeText={setEmail}
                  keyboardType="email-address"
                  className="border rounded-2xl px-4 py-3 text-foreground"
                  style={{ borderColor: colors.border }}
                />
              </View>

              <View>
                <Text className="text-xs text-muted uppercase tracking-widest mb-2">Senha</Text>
                <TextInput
                  placeholder="••••••••"
                  placeholderTextColor={colors.muted}
                  value={password}
                  onChangeText={setPassword}
                  secureTextEntry
                  className="border rounded-2xl px-4 py-3 text-foreground"
                  style={{ borderColor: colors.border }}
                />
              </View>
            </View>

            {/* Button */}
            <TouchableOpacity
              onPress={handleLogin}
              className="rounded-2xl py-4 items-center"
              style={{ backgroundColor: colors.primary }}
            >
              <Text className="font-semibold text-background">Entrar</Text>
            </TouchableOpacity>

            {/* Divider */}
            <View className="flex-row items-center gap-3">
              <View className="flex-1 h-px" style={{ backgroundColor: colors.border }} />
              <Text className="text-xs text-muted">ou</Text>
              <View className="flex-1 h-px" style={{ backgroundColor: colors.border }} />
            </View>

            {/* Social Login */}
            <TouchableOpacity
              className="border rounded-2xl py-3 items-center"
              style={{ borderColor: colors.border }}
            >
              <Text className="text-foreground font-medium">Continuar com Google</Text>
            </TouchableOpacity>
          </Animated.View>

          {/* Footer */}
          <Animated.View entering={FadeInUp.delay(300)} className="flex-row justify-center gap-1">
            <Text className="text-muted">Não tem conta? </Text>
            <TouchableOpacity onPress={() => navigation?.navigate("signup")}>
              <Text className="text-primary font-semibold">Criar agora</Text>
            </TouchableOpacity>
          </Animated.View>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
