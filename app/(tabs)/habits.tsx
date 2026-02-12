import React, { useState } from "react";
import { View, Text, TouchableOpacity, FlatList, Modal, TextInput, ActivityIndicator, ScrollView } from "react-native";
import Animated, { FadeInDown, FadeInUp } from "react-native-reanimated";
import { ScreenContainer } from "@/components/screen-container";
import { Card } from "@/components/card";
import { Button } from "@/components/button";
import { useColors } from "@/hooks/use-colors";
import * as Haptics from "expo-haptics";

interface Habit {
  id: number;
  title: string;
  description: string;
  frequency: string;
  completed: boolean;
}

const MOCK_HABITS: Habit[] = [
  { id: 1, title: "Exercício", description: "30 minutos de atividade física", frequency: "daily", completed: true },
  { id: 2, title: "Meditação", description: "10 minutos de meditação", frequency: "daily", completed: false },
  { id: 3, title: "Leitura", description: "Ler 20 páginas", frequency: "daily", completed: true },
];

export default function HabitsScreen() {
  const colors = useColors();
  const [habits, setHabits] = useState<Habit[]>(MOCK_HABITS);
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [formData, setFormData] = useState({ title: "", description: "", frequency: "daily" });

  const handleAddHabit = () => {
    if (!formData.title.trim()) return;

    if (editingId) {
      setHabits(habits.map(h => h.id === editingId ? { ...h, ...formData } : h));
    } else {
      setHabits([...habits, { id: Date.now(), ...formData, completed: false }]);
    }

    setFormData({ title: "", description: "", frequency: "daily" });
    setEditingId(null);
    setShowModal(false);
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
  };

  const handleToggleHabit = (id: number) => {
    setHabits(habits.map(h => h.id === id ? { ...h, completed: !h.completed } : h));
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
  };

  const handleDeleteHabit = (id: number) => {
    setHabits(habits.filter(h => h.id !== id));
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
  };

  const completedCount = habits.filter(h => h.completed).length;
  const completionPercentage = habits.length > 0 ? Math.round((completedCount / habits.length) * 100) : 0;

  return (
    <ScreenContainer className="flex-1 bg-background">
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ flexGrow: 1 }}>
        {/* Header */}
        <Animated.View entering={FadeInDown.delay(100)} className="px-6 pt-6 pb-4">
          <View className="flex-row justify-between items-center mb-4">
            <View>
              <Text className="text-3xl font-bold text-foreground">Hábitos</Text>
              <Text className="text-sm text-muted mt-1">Construa rotinas consistentes</Text>
            </View>
            <Button size="sm" onPress={() => setShowModal(true)}>
              +
            </Button>
          </View>

          {/* Progress Card */}
          <Card className="gap-3">
            <View className="flex-row justify-between items-center">
              <Text className="text-sm font-semibold text-muted">Progresso Diário</Text>
              <Text className="text-2xl font-bold text-primary">{completionPercentage}%</Text>
            </View>
            <View className="h-2 bg-border rounded-full overflow-hidden">
              <View
                className="h-full bg-primary rounded-full"
                style={{ width: `${completionPercentage}%` }}
              />
            </View>
            <Text className="text-xs text-muted">{completedCount} de {habits.length} concluídos</Text>
          </Card>
        </Animated.View>

        {/* Habits List */}
        <View className="px-6 flex-1">
          {habits.length === 0 ? (
            <Animated.View entering={FadeInUp} className="flex-1 justify-center items-center gap-4">
              <Text className="text-5xl">📝</Text>
              <Text className="text-lg font-semibold text-foreground">Nenhum hábito criado</Text>
              <Text className="text-sm text-muted text-center">Comece a criar hábitos para melhorar sua vida</Text>
            </Animated.View>
          ) : (
            <View className="gap-3 pb-6">
              {habits.map((habit, index) => (
                <Animated.View key={habit.id} entering={FadeInUp.delay(index * 50)}>
                  <Card className="flex-row items-center gap-3">
                    <TouchableOpacity
                      onPress={() => handleToggleHabit(habit.id)}
                      className={`w-6 h-6 rounded-full border-2 items-center justify-center ${
                        habit.completed ? "bg-success border-success" : "border-border"
                      }`}
                    >
                      {habit.completed && <Text className="text-sm text-background">✓</Text>}
                    </TouchableOpacity>

                    <View className="flex-1">
                      <Text className={`font-semibold ${habit.completed ? "text-muted line-through" : "text-foreground"}`}>
                        {habit.title}
                      </Text>
                      <Text className="text-xs text-muted mt-1">{habit.description}</Text>
                    </View>

                    <TouchableOpacity onPress={() => handleDeleteHabit(habit.id)}>
                      <Text className="text-lg">🗑️</Text>
                    </TouchableOpacity>
                  </Card>
                </Animated.View>
              ))}
            </View>
          )}
        </View>
      </ScrollView>

      {/* Add/Edit Modal */}
      <Modal visible={showModal} transparent animationType="slide">
        <View className="flex-1 bg-black/50 justify-end">
          <Animated.View entering={FadeInUp} className="bg-background rounded-t-3xl p-6 gap-4">
            <View className="flex-row justify-between items-center mb-2">
              <Text className="text-2xl font-bold text-foreground">
                {editingId ? "Editar" : "Novo"} Hábito
              </Text>
              <TouchableOpacity onPress={() => setShowModal(false)}>
                <Text className="text-2xl text-muted">×</Text>
              </TouchableOpacity>
            </View>

            <View className="gap-3">
              <View>
                <Text className="text-sm font-semibold text-foreground mb-2">Título</Text>
                <TextInput
                  placeholder="Ex: Exercício"
                  placeholderTextColor={colors.muted}
                  value={formData.title}
                  onChangeText={(text) => setFormData({ ...formData, title: text })}
                  className="border border-border rounded-lg px-4 py-3 text-foreground"
                />
              </View>

              <View>
                <Text className="text-sm font-semibold text-foreground mb-2">Descrição</Text>
                <TextInput
                  placeholder="Ex: 30 minutos de atividade"
                  placeholderTextColor={colors.muted}
                  value={formData.description}
                  onChangeText={(text) => setFormData({ ...formData, description: text })}
                  multiline
                  className="border border-border rounded-lg px-4 py-3 text-foreground"
                />
              </View>

              <View className="flex-row gap-3">
                <Button variant="outline" className="flex-1" onPress={() => setShowModal(false)}>
                  Cancelar
                </Button>
                <Button className="flex-1" onPress={handleAddHabit}>
                  {editingId ? "Atualizar" : "Criar"}
                </Button>
              </View>
            </View>
          </Animated.View>
        </View>
      </Modal>
    </ScreenContainer>
  );
}
