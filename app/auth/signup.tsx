import React, { useEffect } from "react";
import { View, Text, TouchableOpacity, TextInput, ActivityIndicator, KeyboardAvoidingView, Platform } from "react-native";
import Animated, { FadeInDown, FadeInUp, useSharedValue, useAnimatedStyle, withSpring } from "react-native-reanimated";
import { ScreenContainer } from "@/components/screen-container";
import { useColors } from "@/hooks/use-colors";
import { useAuth } from "@/lib/auth-context";
import { router } from "expo-router";
import * as Haptics from "expo-haptics";

const AnimatedTouchableOpacity = Animated.createAnimatedComponent(TouchableOpacity);

export default function SignupScreen() {
  const colors = useColors();
  const { signup, isLoading } = useAuth();
  const [name, setName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [confirmPassword, setConfirmPassword] = React.useState("");
  const [error, setError] = React.useState("");

  const logoScale = useSharedValue(0.8);
  const logoAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: logoScale.value }],
  }));

  useEffect(() => {
    logoScale.value = withSpring(1, { damping: 8, mass: 1 });
  }, []);

  const handleSignup = async () => {
    if (!name || !email || !password || !confirmPassword) {
      setError("Por favor, preencha todos os campos");
      await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      return;
    }

    if (password !== confirmPassword) {
      setError("As senhas não correspondem");
      await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      return;
    }

    if (password.length < 6) {
      setError("A senha deve ter pelo menos 6 caracteres");
      await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      return;
    }

    try {
      setError("");
      await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      await signup(name, email, password);
      router.replace("/(tabs)");
    } catch (err: any) {
      setError(err.message || "Erro ao criar conta");
      await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
    }
  };

  const handleLogin = () => {
    router.back();
  };

  return (
    <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : "height"} className="flex-1">
      <ScreenContainer className="flex-1 justify-between px-6 py-8">
        {/* Header */}
        <Animated.View entering={FadeInDown.delay(100).springify()} style={logoAnimatedStyle} className="items-center mt-8 gap-3">
          <View className="w-16 h-16 bg-gradient-to-br from-primary to-primary/80 rounded-2xl items-center justify-center">
            <Text className="text-3xl font-bold text-background">Z</Text>
          </View>
          <View className="items-center gap-1">
            <Text className="text-2xl font-bold text-foreground">Criar Conta</Text>
            <Text className="text-xs text-muted">Junte-se ao Zenith</Text>
          </View>
        </Animated.View>

        {/* Form */}
        <Animated.View entering={FadeInUp.delay(200).springify()} className="gap-4">
          {/* Name Input */}
          <View className="gap-2">
            <Text className="text-xs font-semibold text-foreground">Nome Completo</Text>
            <View className="border border-border rounded-xl px-4 py-3 bg-surface flex-row items-center gap-3">
              <Text className="text-lg">👤</Text>
              <TextInput
                placeholder="Seu nome"
                placeholderTextColor={colors.muted}
                value={name}
                onChangeText={setName}
                editable={!isLoading}
                className="flex-1 text-foreground text-sm"
              />
            </View>
          </View>

          {/* Email Input */}
          <View className="gap-2">
            <Text className="text-xs font-semibold text-foreground">Email</Text>
            <View className="border border-border rounded-xl px-4 py-3 bg-surface flex-row items-center gap-3">
              <Text className="text-lg">✉️</Text>
              <TextInput
                placeholder="seu@email.com"
                placeholderTextColor={colors.muted}
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                editable={!isLoading}
                className="flex-1 text-foreground text-sm"
              />
            </View>
          </View>

          {/* Password Input */}
          <View className="gap-2">
            <Text className="text-xs font-semibold text-foreground">Senha</Text>
            <View className="border border-border rounded-xl px-4 py-3 bg-surface flex-row items-center gap-3">
              <Text className="text-lg">🔒</Text>
              <TextInput
                placeholder="Mínimo 6 caracteres"
                placeholderTextColor={colors.muted}
                value={password}
                onChangeText={setPassword}
                secureTextEntry
                editable={!isLoading}
                className="flex-1 text-foreground text-sm"
              />
            </View>
          </View>

          {/* Confirm Password Input */}
          <View className="gap-2">
            <Text className="text-xs font-semibold text-foreground">Confirmar Senha</Text>
            <View className="border border-border rounded-xl px-4 py-3 bg-surface flex-row items-center gap-3">
              <Text className="text-lg">🔐</Text>
              <TextInput
                placeholder="Confirme sua senha"
                placeholderTextColor={colors.muted}
                value={confirmPassword}
                onChangeText={setConfirmPassword}
                secureTextEntry
                editable={!isLoading}
                className="flex-1 text-foreground text-sm"
              />
            </View>
          </View>

          {/* Error Message */}
          {error ? (
            <Animated.View entering={FadeInDown} className="bg-error/10 border border-error rounded-lg px-4 py-3">
              <Text className="text-xs text-error font-medium">{error}</Text>
            </Animated.View>
          ) : null}

          {/* Signup Button */}
          <AnimatedTouchableOpacity
            onPress={handleSignup}
            disabled={isLoading}
            className="bg-primary rounded-xl py-3 items-center justify-center active:opacity-80 mt-2"
          >
            {isLoading ? (
              <ActivityIndicator size="small" color={colors.background} />
            ) : (
              <Text className="text-base font-bold text-background">Criar Conta</Text>
            )}
          </AnimatedTouchableOpacity>
        </Animated.View>

        {/* Login Link */}
        <Animated.View entering={FadeInUp.delay(300).springify()} className="items-center gap-2 pb-4">
          <View className="flex-row gap-2 justify-center">
            <Text className="text-xs text-muted">Já tem conta?</Text>
            <TouchableOpacity onPress={handleLogin} activeOpacity={0.7}>
              <Text className="text-xs font-bold text-primary">Fazer login</Text>
            </TouchableOpacity>
          </View>
        </Animated.View>
      </ScreenContainer>
    </KeyboardAvoidingView>
  );
}
