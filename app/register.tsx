import { ScrollView, Text, View, TouchableOpacity, TextInput, Alert } from "react-native";
import { ScreenContainer } from "@/components/screen-container";
import { useColors } from "@/hooks/use-colors";
import { useRouter } from "expo-router";
import { useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function RegisterScreen() {
  const colors = useColors();
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleRegister = async () => {
    if (!name || !email || !password || !confirmPassword) {
      Alert.alert("Erro", "Todos os campos são obrigatórios");
      return;
    }

    if (password !== confirmPassword) {
      Alert.alert("Erro", "As senhas não correspondem");
      return;
    }

    if (password.length < 6) {
      Alert.alert("Erro", "Senha deve ter pelo menos 6 caracteres");
      return;
    }

    try {
      setLoading(true);
      const users = await AsyncStorage.getItem("@zenith:users");
      const usersList = users ? JSON.parse(users) : [];

      if (usersList.some((u: any) => u.email === email)) {
        Alert.alert("Erro", "Email já registrado");
        return;
      }

      const newUser = {
        id: `user_${Date.now()}`,
        name,
        email,
        password,
      };

      usersList.push(newUser);
      await AsyncStorage.setItem("@zenith:users", JSON.stringify(usersList));
      await AsyncStorage.setItem(
        "@zenith:user",
        JSON.stringify({
          id: newUser.id,
          email: newUser.email,
          name: newUser.name,
        })
      );

      Alert.alert("Sucesso", "Conta criada com sucesso!");
      router.replace("/(tabs)");
    } catch (error) {
      Alert.alert("Erro", "Erro ao criar conta");
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScreenContainer className="p-4">
      <ScrollView contentContainerStyle={{ flexGrow: 1 }} showsVerticalScrollIndicator={false}>
        <View className="flex-1 justify-center gap-6">
          <View className="items-center gap-2 mb-6">
            <Text className="text-5xl font-bold text-foreground">Zenith</Text>
            <Text className="text-base text-muted">Criar nova conta</Text>
          </View>

          <View className="gap-4">
            <View>
              <Text className="text-sm font-semibold text-foreground mb-2">Nome</Text>
              <TextInput
                placeholder="Seu nome"
                placeholderTextColor={colors.muted}
                value={name}
                onChangeText={setName}
                autoCapitalize="words"
                editable={!loading}
                className="bg-surface border border-border rounded-lg p-3 text-foreground"
                style={{ color: colors.foreground }}
              />
            </View>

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

            <View>
              <Text className="text-sm font-semibold text-foreground mb-2">Confirmar Senha</Text>
              <TextInput
                placeholder="••••••••"
                placeholderTextColor={colors.muted}
                value={confirmPassword}
                onChangeText={setConfirmPassword}
                secureTextEntry
                editable={!loading}
                className="bg-surface border border-border rounded-lg p-3 text-foreground"
                style={{ color: colors.foreground }}
              />
            </View>

            <TouchableOpacity
              onPress={handleRegister}
              disabled={loading}
              className="bg-foreground rounded-lg py-3 items-center mt-2"
              style={{ opacity: loading ? 0.6 : 1 }}
            >
              <Text className="text-base font-semibold text-background">
                {loading ? "Criando conta..." : "Criar Conta"}
              </Text>
            </TouchableOpacity>
          </View>

          <View className="flex-row items-center justify-center gap-1">
            <Text className="text-sm text-muted">Já tem conta?</Text>
            <TouchableOpacity onPress={() => router.back()}>
              <Text className="text-sm font-semibold text-foreground">Entrar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
