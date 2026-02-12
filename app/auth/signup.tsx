import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, ScrollView } from "react-native";
import Animated, { FadeInDown, FadeInUp } from "react-native-reanimated";
import { ScreenContainer } from "@/components/screen-container";
import { Apple, Google, ArrowLeft } from "iconsax-react-native";
import * as Haptics from "expo-haptics";
import { useAuth } from "@/lib/auth-context";
import { useRouter } from "expo-router";

export default function SignupScreen() {
  const router = useRouter();
  const { signup } = useAuth();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSignup = async () => {
    if (!name || !email || !password || !confirmPassword) {
      setError("Preencha todos os campos");
      return;
    }

    if (password !== confirmPassword) {
      setError("As senhas não coincidem");
      return;
    }

    if (password.length < 6) {
      setError("A senha deve ter no mínimo 6 caracteres");
      return;
    }

    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setLoading(true);
    setError("");
    
    try {
      await signup(name, email, password);
      router.replace("/(tabs)");
    } catch (err) {
      setError("Erro ao criar conta");
      setLoading(false);
    }
  };

  const handleGoogleSignup = async () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    setLoading(true);
    setError("");
    
    try {
      await signup("Google User", "google@example.com", "password");
      router.replace("/(tabs)");
    } catch (err) {
      setError("Erro ao criar conta com Google");
      setLoading(false);
    }
  };

  const handleAppleSignup = async () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    setLoading(true);
    setError("");
    
    try {
      await signup("Apple User", "apple@example.com", "password");
      router.replace("/(tabs)");
    } catch (err) {
      setError("Erro ao criar conta com Apple");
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
          
          {/* Header with Back Button */}
          <Animated.View entering={FadeInDown.delay(100)} className="gap-3">
            <TouchableOpacity 
              onPress={() => router.back()}
              disabled={loading}
              className="w-10 h-10 rounded-full border border-zenith-border items-center justify-center"
            >
              <ArrowLeft size={20} color="#E0E0E0" />
            </TouchableOpacity>
            <Text className="text-zenith-secondary uppercase tracking-widest text-xs font-inter">
              Criar conta
            </Text>
            <Text className="text-white text-5xl font-archivo leading-tight">
              Comece sua{"\n"}jornada.
            </Text>
          </Animated.View>

          {/* Form */}
          <Animated.View entering={FadeInUp.delay(200)} className="gap-4">
            
            {/* Error Message */}
            {error && (
              <View className="bg-red-500/10 border border-red-500/20 rounded-2xl p-3">
                <Text className="text-red-400 text-sm font-inter">{error}</Text>
              </View>
            )}

            {/* Name Input */}
            <View className="gap-2">
              <Text className="text-zenith-secondary uppercase tracking-widest text-xs font-inter">
                Nome
              </Text>
              <TextInput
                placeholder="Seu nome completo"
                placeholderTextColor="#888888"
                value={name}
                onChangeText={(text) => {
                  setName(text);
                  setError("");
                }}
                editable={!loading}
                className="bg-zenith-surface border border-zenith-border rounded-2xl px-4 py-3 text-white font-inter"
              />
            </View>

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

            {/* Confirm Password Input */}
            <View className="gap-2">
              <Text className="text-zenith-secondary uppercase tracking-widest text-xs font-inter">
                Confirmar Senha
              </Text>
              <TextInput
                placeholder="••••••••"
                placeholderTextColor="#888888"
                value={confirmPassword}
                onChangeText={(text) => {
                  setConfirmPassword(text);
                  setError("");
                }}
                secureTextEntry
                editable={!loading}
                className="bg-zenith-surface border border-zenith-border rounded-2xl px-4 py-3 text-white font-inter"
              />
            </View>

            {/* Signup Button */}
            <TouchableOpacity
              onPress={handleSignup}
              disabled={loading || !name || !email || !password || !confirmPassword}
              className="rounded-2xl py-4 items-center mt-2"
              style={{ backgroundColor: "#E0E0E0", opacity: loading || !name || !email || !password || !confirmPassword ? 0.5 : 1 }}
            >
              <Text className="text-zenith-bg font-inter font-semibold">
                {loading ? "Criando conta..." : "Criar conta"}
              </Text>
            </TouchableOpacity>

            {/* Divider */}
            <View className="flex-row items-center gap-3">
              <View className="flex-1 h-px bg-zenith-border" />
              <Text className="text-zenith-secondary text-xs font-inter">ou</Text>
              <View className="flex-1 h-px bg-zenith-border" />
            </View>

            {/* Social Signup */}
            <View className="gap-3">
              {/* Google */}
              <TouchableOpacity
                onPress={handleGoogleSignup}
                disabled={loading}
                className="border border-zenith-border rounded-2xl py-3 items-center flex-row justify-center gap-2"
                style={{ opacity: loading ? 0.5 : 1 }}
              >
                <Google size={20} color="#E0E0E0" />
                <Text className="text-white font-inter font-semibold">Continuar com Google</Text>
              </TouchableOpacity>

              {/* Apple */}
              <TouchableOpacity
                onPress={handleAppleSignup}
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
            <Text className="text-zenith-secondary font-inter">Já tem conta? </Text>
            <TouchableOpacity onPress={() => router.back()} disabled={loading}>
              <Text className="text-white font-inter font-semibold underline">Entrar</Text>
            </TouchableOpacity>
          </Animated.View>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
