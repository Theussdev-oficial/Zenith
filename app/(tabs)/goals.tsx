import React, { useState } from "react";
import { View, Text, TouchableOpacity, Modal, TextInput, ScrollView } from "react-native";
import Animated, { FadeInDown, FadeInUp } from "react-native-reanimated";
import { ScreenContainer } from "@/components/screen-container";
import { Card } from "@/components/card";
import { Button } from "@/components/button";
import { useColors } from "@/hooks/use-colors";
import * as Haptics from "expo-haptics";

interface Goal {
  id: number;
  title: string;
  description: string;
  category: string;
  progress: number;
  targetDate: string;
}

const MOCK_GOALS: Goal[] = [
  { id: 1, title: "Aprender React", description: "Dominar React Native", category: "Educação", progress: 60, targetDate: "2026-06-30" },
  { id: 2, title: "Economizar R$5000", description: "Fundo de emergência", category: "Finanças", progress: 40, targetDate: "2026-12-31" },
  { id: 3, title: "Correr 5km", description: "Preparação para maratona", category: "Saúde", progress: 75, targetDate: "2026-04-30" },
];

const categories = ["Saúde", "Finanças", "Carreira", "Pessoal", "Educação"];

export default function GoalsScreen() {
  const colors = useColors();
  const [goals, setGoals] = useState<Goal[]>(MOCK_GOALS);
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [formData, setFormData] = useState({ title: "", description: "", category: "Pessoal", progress: 0, targetDate: "" });

  const handleAddGoal = () => {
    if (!formData.title.trim()) return;

    if (editingId) {
      setGoals(goals.map(g => g.id === editingId ? { ...g, ...formData } : g));
    } else {
      setGoals([...goals, { id: Date.now(), ...formData }]);
    }

    setFormData({ title: "", description: "", category: "Pessoal", progress: 0, targetDate: "" });
    setEditingId(null);
    setShowModal(false);
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
  };

  const handleDeleteGoal = (id: number) => {
    setGoals(goals.filter(g => g.id !== id));
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
  };

  const handleUpdateProgress = (id: number, newProgress: number) => {
    setGoals(goals.map(g => g.id === id ? { ...g, progress: Math.min(100, newProgress) } : g));
  };

  return (
    <ScreenContainer className="flex-1 bg-background">
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ flexGrow: 1 }}>
        {/* Header */}
        <Animated.View entering={FadeInDown.delay(100)} className="px-6 pt-6 pb-4">
          <View className="flex-row justify-between items-center mb-4">
            <View>
              <Text className="text-3xl font-bold text-foreground">Metas</Text>
              <Text className="text-sm text-muted mt-1">Acompanhe seu progresso</Text>
            </View>
            <Button size="sm" onPress={() => setShowModal(true)}>
              +
            </Button>
          </View>

          {/* Summary */}
          <Card className="gap-2">
            <View className="flex-row justify-between items-center">
              <Text className="text-sm font-semibold text-muted">Metas Ativas</Text>
              <Text className="text-2xl font-bold text-primary">{goals.length}</Text>
            </View>
          </Card>
        </Animated.View>

        {/* Goals List */}
        <View className="px-6 flex-1">
          {goals.length === 0 ? (
            <Animated.View entering={FadeInUp} className="flex-1 justify-center items-center gap-4">
              <Text className="text-5xl">🎯</Text>
              <Text className="text-lg font-semibold text-foreground">Nenhuma meta criada</Text>
              <Text className="text-sm text-muted text-center">Defina metas para alcançar seus objetivos</Text>
            </Animated.View>
          ) : (
            <View className="gap-3 pb-6">
              {goals.map((goal, index) => (
                <Animated.View key={goal.id} entering={FadeInUp.delay(index * 50)}>
                  <Card className="gap-3">
                    <View className="flex-row justify-between items-start">
                      <View className="flex-1">
                        <Text className="font-semibold text-foreground">{goal.title}</Text>
                        <Text className="text-xs text-muted mt-1">{goal.description}</Text>
                        <View className="flex-row gap-2 mt-2">
                          <View className="bg-primary/10 rounded-full px-2 py-1">
                            <Text className="text-xs font-semibold text-primary">{goal.category}</Text>
                          </View>
                        </View>
                      </View>
                      <TouchableOpacity onPress={() => handleDeleteGoal(goal.id)}>
                        <Text className="text-lg">🗑️</Text>
                      </TouchableOpacity>
                    </View>

                    {/* Progress Bar */}
                    <View className="gap-2">
                      <View className="flex-row justify-between items-center">
                        <Text className="text-xs text-muted">Progresso</Text>
                        <Text className="text-xs font-bold text-primary">{goal.progress}%</Text>
                      </View>
                      <View className="h-2 bg-border rounded-full overflow-hidden">
                        <View
                          className="h-full bg-primary rounded-full"
                          style={{ width: `${goal.progress}%` }}
                        />
                      </View>
                    </View>

                    {/* Progress Controls */}
                    <View className="flex-row gap-2">
                      <TouchableOpacity
                        onPress={() => handleUpdateProgress(goal.id, goal.progress - 10)}
                        className="flex-1 bg-surface border border-border rounded-lg py-2 items-center"
                      >
                        <Text className="text-sm font-semibold text-foreground">-10%</Text>
                      </TouchableOpacity>
                      <TouchableOpacity
                        onPress={() => handleUpdateProgress(goal.id, goal.progress + 10)}
                        className="flex-1 bg-primary rounded-lg py-2 items-center"
                      >
                        <Text className="text-sm font-semibold text-background">+10%</Text>
                      </TouchableOpacity>
                    </View>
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
                {editingId ? "Editar" : "Nova"} Meta
              </Text>
              <TouchableOpacity onPress={() => setShowModal(false)}>
                <Text className="text-2xl text-muted">×</Text>
              </TouchableOpacity>
            </View>

            <View className="gap-3">
              <View>
                <Text className="text-sm font-semibold text-foreground mb-2">Título</Text>
                <TextInput
                  placeholder="Ex: Aprender React"
                  placeholderTextColor={colors.muted}
                  value={formData.title}
                  onChangeText={(text) => setFormData({ ...formData, title: text })}
                  className="border border-border rounded-lg px-4 py-3 text-foreground"
                />
              </View>

              <View>
                <Text className="text-sm font-semibold text-foreground mb-2">Descrição</Text>
                <TextInput
                  placeholder="Detalhes da meta"
                  placeholderTextColor={colors.muted}
                  value={formData.description}
                  onChangeText={(text) => setFormData({ ...formData, description: text })}
                  multiline
                  className="border border-border rounded-lg px-4 py-3 text-foreground"
                />
              </View>

              <View>
                <Text className="text-sm font-semibold text-foreground mb-2">Categoria</Text>
                <View className="flex-row gap-2 flex-wrap">
                  {categories.map((cat) => (
                    <TouchableOpacity
                      key={cat}
                      onPress={() => setFormData({ ...formData, category: cat })}
                      className={`px-4 py-2 rounded-lg border ${
                        formData.category === cat
                          ? "bg-primary border-primary"
                          : "bg-surface border-border"
                      }`}
                    >
                      <Text className={`text-xs font-semibold ${formData.category === cat ? "text-background" : "text-foreground"}`}>
                        {cat}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>

              <View className="flex-row gap-3">
                <Button variant="outline" className="flex-1" onPress={() => setShowModal(false)}>
                  Cancelar
                </Button>
                <Button className="flex-1" onPress={handleAddGoal}>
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
