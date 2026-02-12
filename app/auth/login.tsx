import React, { useEffect } from "react";
import { View, Text, TouchableOpacity, TextInput, ActivityIndicator, KeyboardAvoidingView, Platform } from "react-native";
import Animated, { FadeInDown, FadeInUp, useSharedValue, useAnimatedStyle, withSpring } from "react-native-reanimated";
import { ScreenContainer } from "@/components/screen-container";
import { useColors } from "@/hooks/use-colors";
import { useAuth } from "@/lib/auth-context";
import { router } from "expo-router";
import * as Haptics from "expo-haptics";

const AnimatedTouchableOpacity = Animated.createAnimatedComponent(TouchableOpacity);

export default function LoginScreen() {
  const colors = useColors();
  const { login, isLoading } = useAuth();
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [error, setError] = React.useState("");

  const logoScale = useSharedValue(0.8);
  const logoAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: logoScale.value }],
  }));

  useEffect(() => {
    logoScale.value = withSpring(1, { damping: 8, mass: 1 });
  }, []);

  const handleLogin = async () => {
    if (!email || !password) {
      setError("Por favor, preencha todos os campos");
      await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      return;
    }

    try {
      setError("");
      await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      await login(email, password);
      router.replace("/(tabs)");
    } catch (err: any) {
      setError(err.message || "Erro ao fazer login");
      await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
    }
  };

  const handleSignUp = () => {
    router.push("/auth/signup");
  };

  return (
    <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : "height"} className="flex-1">
      <ScreenContainer className="flex-1 justify-between px-6 py-8">
        {/* Logo & Header */}
        <Animated.View entering={FadeInDown.delay(100).springify()} style={logoAnimatedStyle} className="items-center mt-12 gap-4">
          <View className="w-20 h-20 bg-gradient-to-br from-primary to-primary/80 rounded-3xl items-center justify-center">
            <Text className="text-4xl font-bold text-background">Z</Text>
          </View>
          <View className="items-center gap-2">
            <Text className="text-3xl font-bold text-foreground">Zenith</Text>
            <Text className="text-sm text-muted">Organize sua vida, alcance seus objetivos</Text>
          </View>
        </Animated.View>

        {/* Form */}
        <Animated.View entering={FadeInUp.delay(200).springify()} className="gap-6">
          {/* Email Input */}
          <View className="gap-2">
            <Text className="text-sm font-semibold text-foreground">Email</Text>
            <View className="border border-border rounded-2xl px-4 py-3 bg-surface flex-row items-center gap-3">
              <Text className="text-xl">✉️</Text>
              <TextInput
                placeholder="seu@email.com"
                placeholderTextColor={colors.muted}
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                editable={!isLoading}
                className="flex-1 text-foreground text-base"
              />
            </View>
          </View>

          {/* Password Input */}
          <View className="gap-2">
            <Text className="text-sm font-semibold text-foreground">Senha</Text>
            <View className="border border-border rounded-2xl px-4 py-3 bg-surface flex-row items-center gap-3">
              <Text className="text-xl">🔒</Text>
              <TextInput
                placeholder="Sua senha"
                placeholderTextColor={colors.muted}
                value={password}
                onChangeText={setPassword}
                secureTextEntry
                editable={!isLoading}
                className="flex-1 text-foreground text-base"
              />
            </View>
          </View>

          {/* Error Message */}
          {error ? (
            <Animated.View entering={FadeInDown} className="bg-error/10 border border-error rounded-lg px-4 py-3">
              <Text className="text-sm text-error font-medium">{error}</Text>
            </Animated.View>
          ) : null}

          {/* Login Button */}
          <AnimatedTouchableOpacity
            onPress={handleLogin}
            disabled={isLoading}
            className="bg-primary rounded-2xl py-4 items-center justify-center active:opacity-80"
          >
            {isLoading ? (
              <ActivityIndicator size="small" color={colors.background} />
            ) : (
              <Text className="text-lg font-bold text-background">Entrar</Text>
            )}
          </AnimatedTouchableOpacity>

          {/* Divider */}
          <View className="flex-row items-center gap-3">
            <View className="flex-1 h-px bg-border" />
            <Text className="text-xs text-muted">ou</Text>
            <View className="flex-1 h-px bg-border" />
          </View>

          {/* OAuth Buttons */}
          <View className="gap-3">
            <TouchableOpacity className="border border-border rounded-2xl py-3 items-center justify-center flex-row gap-2 bg-surface active:opacity-70">
              <Text className="text-xl">🐙</Text>
              <Text className="font-semibold text-foreground">GitHub</Text>
            </TouchableOpacity>
            <TouchableOpacity className="border border-border rounded-2xl py-3 items-center justify-center flex-row gap-2 bg-surface active:opacity-70">
              <Text className="text-xl">🔵</Text>
              <Text className="font-semibold text-foreground">Google</Text>
            </TouchableOpacity>
          </View>
        </Animated.View>

        {/* Sign Up Link */}
        <Animated.View entering={FadeInUp.delay(300).springify()} className="items-center gap-2 pb-4">
          <View className="flex-row gap-2 justify-center">
            <Text className="text-sm text-muted">Não tem conta?</Text>
            <TouchableOpacity onPress={handleSignUp} activeOpacity={0.7}>
              <Text className="text-sm font-bold text-primary">Criar conta</Text>
            </TouchableOpacity>
          </View>
        </Animated.View>
      </ScreenContainer>
    </KeyboardAvoidingView>
  );
}
