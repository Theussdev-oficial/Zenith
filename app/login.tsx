import { ScrollView, Text, View, TouchableOpacity, TextInput, Alert } from "react-native";
import { ScreenContainer } from "@/components/screen-container";
import { useColors } from "@/hooks/use-colors";
import { useRouter } from "expo-router";
import { useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function LoginScreen() {
  const colors = useColors();
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert("Erro", "Email e senha são obrigatórios");
      return;
    }

    try {
      setLoading(true);

      // Buscar usuários salvos
      const users = await AsyncStorage.getItem("@zenith:users");
      const usersList = users ? JSON.parse(users) : [];

      // Verificar credenciais
      const user = usersList.find(
        (u: any) => u.email === email && u.password === password
      );

      if (!user) {
        Alert.alert("Erro", "Email ou senha inválidos");
        return;
      }

      // Salvar sessão
      await AsyncStorage.setItem(
        "@zenith:user",
        JSON.stringify({
          id: user.id,
          email: user.email,
          name: user.name,
        })
      );

      router.replace("/(tabs)");
    } catch (error) {
      Alert.alert("Erro", "Erro ao fazer login");
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScreenContainer className="p-4">
      <ScrollView contentContainerStyle={{ flexGrow: 1 }} showsVerticalScrollIndicator={false}>
        <View className="flex-1 justify-center gap-6">
          {/* Logo/Título */}
          <View className="items-center gap-2 mb-6">
            <Text className="text-5xl font-bold text-foreground">Zenith</Text>
            <Text className="text-base text-muted">Gerencie sua vida</Text>
          </View>

          {/* Formulário */}
          <View className="gap-4">
            {/* Email */}
            <View>
              <Text className="text-sm font-semibold text-foreground mb-2">Email</Text>
              <TextInput
                placeholder="seu@email.com"
                placeholderTextColor={colors.muted}
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
                editable={!loading}
                className="bg-surface border border-border rounded-lg p-3 text-foreground"
                style={{ color: colors.foreground }}
              />
            </View>

            {/* Senha */}
            <View>
              <Text className="text-sm font-semibold text-foreground mb-2">Senha</Text>
              <TextInput
                placeholder="••••••••"
                placeholderTextColor={colors.muted}
                value={password}
                onChangeText={setPassword}
                secureTextEntry
                editable={!loading}
                className="bg-surface border border-border rounded-lg p-3 text-foreground"
                style={{ color: colors.foreground }}
              />
            </View>

            {/* Botão Login */}
            <TouchableOpacity
              onPress={handleLogin}
              disabled={loading}
              className="bg-foreground rounded-lg py-3 items-center mt-2"
              style={{ opacity: loading ? 0.6 : 1 }}
            >
              <Text className="text-base font-semibold text-background">
                {loading ? "Entrando..." : "Entrar"}
              </Text>
            </TouchableOpacity>
          </View>

          {/* Divisor */}
          <View className="flex-row items-center gap-3 my-2">
            <View className="flex-1 h-px bg-border" />
            <Text className="text-xs text-muted">ou</Text>
            <View className="flex-1 h-px bg-border" />
          </View>

          {/* Link para Registro */}
          <View className="flex-row items-center justify-center gap-1">
            <Text className="text-sm text-muted">Não tem conta?</Text>
            <TouchableOpacity onPress={() => router.push("/register" as any)}>
              <Text className="text-sm font-semibold text-foreground">Criar conta</Text>
            </TouchableOpacity>
          </View>

          {/* Demo Account */}
          <View className="bg-surface rounded-lg p-4 border border-border">
            <Text className="text-xs font-semibold text-muted mb-2">CONTA DE DEMONSTRAÇÃO</Text>
            <Text className="text-xs text-muted mb-2">Email: demo@zenith.com</Text>
            <Text className="text-xs text-muted mb-3">Senha: 123456</Text>
            <TouchableOpacity
              onPress={() => {
                setEmail("demo@zenith.com");
                setPassword("123456");
              }}
              className="bg-foreground rounded-lg py-2 items-center"
            >
              <Text className="text-xs font-semibold text-background">Usar Demo</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
