import React, { useState } from "react";
import { View, Text, ScrollView, TouchableOpacity, Modal, TextInput } from "react-native";
import Animated, { FadeInDown, FadeInUp } from "react-native-reanimated";
import { ScreenContainer } from "@/components/screen-container";
import { PremiumCard } from "@/components/premium-card";
import { useColors } from "@/hooks/use-colors";
import * as Haptics from "expo-haptics";

interface Habit {
  id: number;
  name: string;
  streak: number;
  completed: boolean;
}

const MOCK_HABITS: Habit[] = [
  { id: 1, name: "Meditação", streak: 12, completed: true },
  { id: 2, name: "Exercício", streak: 8, completed: false },
  { id: 3, name: "Leitura", streak: 5, completed: true },
];

export default function HabitsScreen() {
  const colors = useColors();
  const [habits, setHabits] = useState<Habit[]>(MOCK_HABITS);
  const [showModal, setShowModal] = useState(false);
  const [newHabit, setNewHabit] = useState("");

  const handleAddHabit = () => {
    if (!newHabit.trim()) return;
    setHabits([...habits, { id: Date.now(), name: newHabit, streak: 0, completed: false }]);
    setNewHabit("");
    setShowModal(false);
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
  };

  const toggleHabit = (id: number) => {
    setHabits(habits.map(h => h.id === id ? { ...h, completed: !h.completed, streak: !h.completed ? h.streak + 1 : Math.max(0, h.streak - 1) } : h));
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  };

  const completedCount = habits.filter(h => h.completed).length;
  const completionRate = habits.length > 0 ? Math.round((completedCount / habits.length) * 100) : 0;

  return (
    <ScreenContainer className="flex-1 bg-background">
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ flexGrow: 1, paddingBottom: 100 }}>
        {/* Header */}
        <Animated.View entering={FadeInDown.delay(100)} className="px-6 pt-12 pb-8">
          <Text className="text-xs text-muted uppercase tracking-widest">Hábitos</Text>
          <Text className="text-4xl font-black text-foreground mt-2">Gerencie seus{"\n"}hábitos.</Text>
        </Animated.View>

        {/* Stats */}
        <View className="px-6 gap-4 pb-8">
          <PremiumCard animated delay={150}>
            <View className="flex-row justify-between items-center">
              <View>
                <Text className="text-xs text-muted uppercase tracking-widest mb-2">Taxa de Conclusão</Text>
                <Text className="text-3xl font-mono font-bold text-foreground">{completionRate}%</Text>
              </View>
              <View
                className="w-16 h-16 rounded-full items-center justify-center"
                style={{ backgroundColor: colors.border }}
              >
                <Text className="text-2xl font-bold text-foreground">{completedCount}/{habits.length}</Text>
              </View>
            </View>
          </PremiumCard>

          {/* Habits List */}
          <View className="gap-3">
            {habits.map((habit, index) => (
              <Animated.View key={habit.id} entering={FadeInUp.delay(200 + index * 50)}>
                <PremiumCard onPress={() => toggleHabit(habit.id)}>
                  <View className="flex-row items-center justify-between">
                    <View className="flex-1">
                      <Text className="text-foreground font-semibold">{habit.name}</Text>
                      <Text className="text-xs text-muted mt-1">Sequência: {habit.streak} dias</Text>
                    </View>
                    <View
                      className="w-8 h-8 rounded-full items-center justify-center border-2"
                      style={{
                        borderColor: habit.completed ? colors.primary : colors.border,
                        backgroundColor: habit.completed ? colors.primary : "transparent",
                      }}
                    >
                      {habit.completed && <Text className="text-background font-bold">✓</Text>}
                    </View>
                  </View>
                </PremiumCard>
              </Animated.View>
            ))}
          </View>

          {/* Add Button */}
          <TouchableOpacity
            onPress={() => setShowModal(true)}
            className="rounded-2xl py-4 items-center border"
            style={{ borderColor: colors.border }}
          >
            <Text className="text-foreground font-semibold">+ Novo Hábito</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* Modal */}
      <Modal visible={showModal} transparent animationType="slide">
        <View className="flex-1 bg-black/50 justify-end">
          <Animated.View entering={FadeInUp} className="bg-surface rounded-t-3xl p-6 gap-4" style={{ borderTopColor: colors.border, borderTopWidth: 1 }}>
            <View className="flex-row justify-between items-center mb-2">
              <Text className="text-2xl font-black text-foreground">Novo Hábito</Text>
              <TouchableOpacity onPress={() => setShowModal(false)}>
                <Text className="text-2xl text-muted">×</Text>
              </TouchableOpacity>
            </View>

            <TextInput
              placeholder="Nome do hábito"
              placeholderTextColor={colors.muted}
              value={newHabit}
              onChangeText={setNewHabit}
              className="border rounded-2xl px-4 py-3 text-foreground"
              style={{ borderColor: colors.border }}
            />

            <View className="flex-row gap-3">
              <TouchableOpacity
                onPress={() => setShowModal(false)}
                className="flex-1 border rounded-2xl py-3 items-center"
                style={{ borderColor: colors.border }}
              >
                <Text className="text-foreground font-semibold">Cancelar</Text>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={handleAddHabit}
                className="flex-1 rounded-2xl py-3 items-center"
                style={{ backgroundColor: colors.primary }}
              >
                <Text className="text-background font-semibold">Criar</Text>
              </TouchableOpacity>
            </View>
          </Animated.View>
        </View>
      </Modal>
    </ScreenContainer>
  );
}
