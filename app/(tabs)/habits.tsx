import React, { useState } from "react";
import { View, Text, ScrollView, TouchableOpacity, Modal, TextInput } from "react-native";
import { ScreenContainer } from "@/components/screen-container";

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
  const [habits, setHabits] = useState<Habit[]>(MOCK_HABITS);
  const [showModal, setShowModal] = useState(false);
  const [newHabit, setNewHabit] = useState("");

  const handleAddHabit = () => {
    if (!newHabit.trim()) return;
    setHabits([...habits, { id: Date.now(), name: newHabit, streak: 0, completed: false }]);
    setNewHabit("");
    setShowModal(false);
  };

  const toggleHabit = (id: number) => {
    setHabits(habits.map(h => h.id === id ? { ...h, completed: !h.completed, streak: !h.completed ? h.streak + 1 : Math.max(0, h.streak - 1) } : h));
  };

  const completedCount = habits.filter(h => h.completed).length;
  const completionRate = habits.length > 0 ? Math.round((completedCount / habits.length) * 100) : 0;

  return (
    <ScreenContainer className="flex-1 bg-zenith-bg">
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ flexGrow: 1, paddingBottom: 120 }}>
        
        {/* Header Editorial */}
        <View className="px-6 pt-12 pb-8">
          <Text className="text-zenith-secondary uppercase tracking-widest text-xs font-inter mb-2">
            Hábitos
          </Text>
          <Text className="text-white text-4xl font-archivo leading-tight">
            Gerencie seus{"\n"}hábitos.
          </Text>
        </View>

        {/* Content */}
        <View className="px-6 gap-4">
          
          {/* Stats Card */}
          <View className="w-full bg-zenith-surface border border-zenith-border rounded-3xl p-6">
            <View className="flex-row justify-between items-center">
              <View>
                <Text className="text-zenith-secondary uppercase tracking-widest text-xs mb-2">
                  Taxa de Conclusão
                </Text>
                <Text className="text-white text-2xl font-mono font-bold">{completionRate}%</Text>
              </View>
              <View className="w-16 h-16 rounded-full items-center justify-center bg-zenith-border">
                <Text className="text-white text-lg font-mono font-bold">{completedCount}/{habits.length}</Text>
              </View>
            </View>
          </View>

          {/* Habits List */}
          <View className="gap-3">
            {habits.map((habit) => (
              <TouchableOpacity
                key={habit.id}
                onPress={() => toggleHabit(habit.id)}
                className="bg-zenith-surface border border-zenith-border rounded-2xl p-4"
              >
                <View className="flex-row items-center justify-between">
                  <View className="flex-1">
                    <Text className="text-white font-inter font-semibold">{habit.name}</Text>
                    <Text className="text-zenith-secondary text-xs mt-1">Sequência: {habit.streak} dias</Text>
                  </View>
                  <View
                    className="w-8 h-8 rounded-full items-center justify-center border-2"
                    style={{
                      borderColor: habit.completed ? "#E0E0E0" : "rgba(255, 255, 255, 0.08)",
                      backgroundColor: habit.completed ? "#E0E0E0" : "transparent",
                    }}
                  >
                    {habit.completed && <Text className="text-zenith-bg font-bold text-xs">✓</Text>}
                  </View>
                </View>
              </TouchableOpacity>
            ))}
          </View>

          {/* Add Button */}
          <TouchableOpacity
            onPress={() => setShowModal(true)}
            className="rounded-2xl py-4 items-center border border-zenith-border"
          >
            <Text className="text-white font-inter font-semibold">+ Novo Hábito</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* Modal */}
      <Modal visible={showModal} transparent animationType="slide">
        <View className="flex-1 bg-black/50 justify-end">
          <View className="bg-zenith-surface rounded-t-3xl p-6 gap-4 border-t border-zenith-border">
            <View className="flex-row justify-between items-center mb-2">
              <Text className="text-2xl font-archivo text-white">Novo Hábito</Text>
              <TouchableOpacity onPress={() => setShowModal(false)}>
                <Text className="text-2xl text-zenith-secondary">×</Text>
              </TouchableOpacity>
            </View>

            <TextInput
              placeholder="Nome do hábito"
              placeholderTextColor="#888888"
              value={newHabit}
              onChangeText={setNewHabit}
              className="border border-zenith-border rounded-2xl px-4 py-3 text-white"
            />

            <View className="flex-row gap-3">
              <TouchableOpacity
                onPress={() => setShowModal(false)}
                className="flex-1 border border-zenith-border rounded-2xl py-3 items-center"
              >
                <Text className="text-white font-inter font-semibold">Cancelar</Text>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={handleAddHabit}
                className="flex-1 rounded-2xl py-3 items-center"
                style={{ backgroundColor: "#E0E0E0" }}
              >
                <Text className="text-zenith-bg font-inter font-semibold">Criar</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </ScreenContainer>
  );
}
