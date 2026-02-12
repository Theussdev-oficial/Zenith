import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, ScrollView } from "react-native";
import Animated, { FadeInDown, FadeInUp } from "react-native-reanimated";
import { ScreenContainer } from "@/components/screen-container";
import { Apple, Google } from "iconsax-react-native";
import * as Haptics from "expo-haptics";
import { useAuth } from "@/lib/auth-context";
import { useRouter } from "expo-router";

export default function LoginScreen() {
  const router = useRouter();
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async () => {
    if (!email || !password) {
      setError("Preencha todos os campos");
      return;
    }
    
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setLoading(true);
    setError("");
    
    try {
      await login(email, password);
      router.replace("/(tabs)");
    } catch (err) {
      setError("Erro ao fazer login");
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    setLoading(true);
    setError("");
    
    try {
      await login("google@example.com", "password");
      router.replace("/(tabs)");
    } catch (err) {
      setError("Erro ao fazer login com Google");
      setLoading(false);
    }
  };

  const handleAppleLogin = async () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    setLoading(true);
    setError("");
    
    try {
      await login("apple@example.com", "password");
      router.replace("/(tabs)");
    } catch (err) {
      setError("Erro ao fazer login com Apple");
      setLoading(false);
    }
  };

  return (
    <ScreenContainer className="flex-1 bg-zenith-bg">
      <ScrollView 
        contentContainerStyle={{ flexGrow: 1 }} 
        showsVerticalScrollIndicator={false}
      >
        <View className="flex-1 justify-between px-6 py-12">
          
          {/* Header */}
          <Animated.View entering={FadeInDown.delay(100)} className="gap-3">
            <Text className="text-zenith-secondary uppercase tracking-widest text-xs font-inter">
              Bem-vindo de volta
            </Text>
            <Text className="text-white text-5xl font-archivo leading-tight">
              Foco no{"\n"}Progresso.
            </Text>
          </Animated.View>

          {/* Form */}
          <Animated.View entering={FadeInUp.delay(200)} className="gap-6">
            
            {/* Error Message */}
            {error && (
              <View className="bg-red-500/10 border border-red-500/20 rounded-2xl p-3">
                <Text className="text-red-400 text-sm font-inter">{error}</Text>
              </View>
            )}
            
            {/* Email Input */}
            <View className="gap-2">
              <Text className="text-zenith-secondary uppercase tracking-widest text-xs font-inter">
                Email
              </Text>
              <TextInput
                placeholder="seu@email.com"
                placeholderTextColor="#888888"
                value={email}
                onChangeText={(text) => {
                  setEmail(text);
                  setError("");
                }}
                keyboardType="email-address"
                editable={!loading}
                className="bg-zenith-surface border border-zenith-border rounded-2xl px-4 py-3 text-white font-inter"
              />
            </View>

            {/* Password Input */}
            <View className="gap-2">
              <Text className="text-zenith-secondary uppercase tracking-widest text-xs font-inter">
                Senha
              </Text>
              <TextInput
                placeholder="••••••••"
                placeholderTextColor="#888888"
                value={password}
                onChangeText={(text) => {
                  setPassword(text);
                  setError("");
                }}
                secureTextEntry
                editable={!loading}
                className="bg-zenith-surface border border-zenith-border rounded-2xl px-4 py-3 text-white font-inter"
              />
            </View>

            {/* Login Button */}
            <TouchableOpacity
              onPress={handleLogin}
              disabled={loading || !email || !password}
              className="rounded-2xl py-4 items-center"
              style={{ backgroundColor: "#E0E0E0", opacity: loading || !email || !password ? 0.5 : 1 }}
            >
              <Text className="text-zenith-bg font-inter font-semibold">
                {loading ? "Entrando..." : "Entrar"}
              </Text>
            </TouchableOpacity>

            {/* Divider */}
            <View className="flex-row items-center gap-3">
              <View className="flex-1 h-px bg-zenith-border" />
              <Text className="text-zenith-secondary text-xs font-inter">ou</Text>
              <View className="flex-1 h-px bg-zenith-border" />
            </View>

            {/* Social Login */}
            <View className="gap-3">
              {/* Google */}
              <TouchableOpacity
                onPress={handleGoogleLogin}
                disabled={loading}
                className="border border-zenith-border rounded-2xl py-3 items-center flex-row justify-center gap-2"
                style={{ opacity: loading ? 0.5 : 1 }}
              >
                <Google size={20} color="#E0E0E0" />
                <Text className="text-white font-inter font-semibold">Continuar com Google</Text>
              </TouchableOpacity>

              {/* Apple */}
              <TouchableOpacity
                onPress={handleAppleLogin}
                disabled={loading}
                className="border border-zenith-border rounded-2xl py-3 items-center flex-row justify-center gap-2"
                style={{ opacity: loading ? 0.5 : 1 }}
              >
                <Apple size={20} color="#E0E0E0" />
                <Text className="text-white font-inter font-semibold">Continuar com Apple</Text>
              </TouchableOpacity>
            </View>
          </Animated.View>

          {/* Footer */}
          <Animated.View entering={FadeInUp.delay(300)} className="flex-row justify-center gap-1">
            <Text className="text-zenith-secondary font-inter">Não tem conta? </Text>
            <TouchableOpacity onPress={() => router.push("/auth/signup")} disabled={loading}>
              <Text className="text-white font-inter font-semibold underline">Criar agora</Text>
            </TouchableOpacity>
          </Animated.View>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
