import React, { useState } from "react";
import { View, Text, TouchableOpacity, Modal, TextInput, ScrollView } from "react-native";
import Animated, { FadeInDown, FadeInUp } from "react-native-reanimated";
import { ScreenContainer } from "@/components/screen-container";
import { Card } from "@/components/card";
import { Button } from "@/components/button";
import { useColors } from "@/hooks/use-colors";
import * as Haptics from "expo-haptics";

interface Task {
  id: number;
  title: string;
  description: string;
  priority: "low" | "medium" | "high";
  completed: boolean;
}

const MOCK_TASKS: Task[] = [
  { id: 1, title: "Finalizar projeto", description: "Completar o design do app", priority: "high", completed: false },
  { id: 2, title: "Revisar código", description: "Code review do PR #123", priority: "medium", completed: false },
  { id: 3, title: "Atualizar docs", description: "Documentação do novo módulo", priority: "low", completed: true },
];

const priorityColors = {
  low: { bg: "bg-success/10", text: "text-success", label: "Baixa" },
  medium: { bg: "bg-warning/10", text: "text-warning", label: "Média" },
  high: { bg: "bg-error/10", text: "text-error", label: "Alta" },
};

export default function TasksScreen() {
  const colors = useColors();
  const [tasks, setTasks] = useState<Task[]>(MOCK_TASKS);
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [formData, setFormData] = useState({ title: "", description: "", priority: "medium" as "low" | "medium" | "high" });

  const handleAddTask = () => {
    if (!formData.title.trim()) return;

    if (editingId) {
      setTasks(tasks.map(t => t.id === editingId ? { ...t, ...formData } : t));
    } else {
      setTasks([...tasks, { id: Date.now(), ...formData, completed: false }]);
    }

    setFormData({ title: "", description: "", priority: "medium" as "low" | "medium" | "high" });
    setEditingId(null);
    setShowModal(false);
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
  };

  const handleToggleTask = (id: number) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
  };

  const handleDeleteTask = (id: number) => {
    setTasks(tasks.filter(t => t.id !== id));
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
  };

  const activeTasks = tasks.filter(t => !t.completed);
  const completedTasks = tasks.filter(t => t.completed);

  return (
    <ScreenContainer className="flex-1 bg-background">
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ flexGrow: 1 }}>
        {/* Header */}
        <Animated.View entering={FadeInDown.delay(100)} className="px-6 pt-6 pb-4">
          <View className="flex-row justify-between items-center mb-4">
            <View>
              <Text className="text-3xl font-bold text-foreground">Tarefas</Text>
              <Text className="text-sm text-muted mt-1">{activeTasks.length} pendentes</Text>
            </View>
            <Button size="sm" onPress={() => setShowModal(true)}>
              +
            </Button>
          </View>

          {/* Stats */}
          <View className="flex-row gap-3">
            <Card className="flex-1">
              <Text className="text-2xl font-bold text-primary">{activeTasks.length}</Text>
              <Text className="text-xs text-muted mt-1">Ativas</Text>
            </Card>
            <Card className="flex-1">
              <Text className="text-2xl font-bold text-success">{completedTasks.length}</Text>
              <Text className="text-xs text-muted mt-1">Concluídas</Text>
            </Card>
          </View>
        </Animated.View>

        {/* Tasks List */}
        <View className="px-6 flex-1">
          {tasks.length === 0 ? (
            <Animated.View entering={FadeInUp} className="flex-1 justify-center items-center gap-4">
              <Text className="text-5xl">✅</Text>
              <Text className="text-lg font-semibold text-foreground">Nenhuma tarefa</Text>
              <Text className="text-sm text-muted text-center">Você está em dia com suas tarefas!</Text>
            </Animated.View>
          ) : (
            <View className="gap-3 pb-6">
              {/* Active Tasks */}
              {activeTasks.length > 0 && (
                <>
                  <Text className="text-sm font-semibold text-muted mt-4">PENDENTES</Text>
                  {activeTasks.map((task, index) => (
                    <Animated.View key={task.id} entering={FadeInUp.delay(index * 50)}>
                      <Card className="flex-row items-start gap-3">
                        <TouchableOpacity
                          onPress={() => handleToggleTask(task.id)}
                          className="w-6 h-6 rounded-full border-2 border-border mt-1"
                        />

                        <View className="flex-1">
                          <Text className="font-semibold text-foreground">{task.title}</Text>
                          <Text className="text-xs text-muted mt-1">{task.description}</Text>
                          <View className={`${priorityColors[task.priority].bg} rounded-full px-2 py-1 mt-2 w-fit`}>
                            <Text className={`text-xs font-semibold ${priorityColors[task.priority].text}`}>
                              {priorityColors[task.priority].label}
                            </Text>
                          </View>
                        </View>

                        <TouchableOpacity onPress={() => handleDeleteTask(task.id)}>
                          <Text className="text-lg">🗑️</Text>
                        </TouchableOpacity>
                      </Card>
                    </Animated.View>
                  ))}
                </>
              )}

              {/* Completed Tasks */}
              {completedTasks.length > 0 && (
                <>
                  <Text className="text-sm font-semibold text-muted mt-4">CONCLUÍDAS</Text>
                  {completedTasks.map((task, index) => (
                    <Animated.View key={task.id} entering={FadeInUp.delay(index * 50)}>
                      <Card className="flex-row items-start gap-3 opacity-60">
                        <TouchableOpacity
                          onPress={() => handleToggleTask(task.id)}
                          className="w-6 h-6 rounded-full bg-success border-2 border-success items-center justify-center mt-1"
                        >
                          <Text className="text-sm text-background">✓</Text>
                        </TouchableOpacity>

                        <View className="flex-1">
                          <Text className="font-semibold text-foreground line-through">{task.title}</Text>
                          <Text className="text-xs text-muted mt-1 line-through">{task.description}</Text>
                        </View>

                        <TouchableOpacity onPress={() => handleDeleteTask(task.id)}>
                          <Text className="text-lg">🗑️</Text>
                        </TouchableOpacity>
                      </Card>
                    </Animated.View>
                  ))}
                </>
              )}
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
                {editingId ? "Editar" : "Nova"} Tarefa
              </Text>
              <TouchableOpacity onPress={() => setShowModal(false)}>
                <Text className="text-2xl text-muted">×</Text>
              </TouchableOpacity>
            </View>

            <View className="gap-3">
              <View>
                <Text className="text-sm font-semibold text-foreground mb-2">Título</Text>
                <TextInput
                  placeholder="Ex: Finalizar projeto"
                  placeholderTextColor={colors.muted}
                  value={formData.title}
                  onChangeText={(text) => setFormData({ ...formData, title: text })}
                  className="border border-border rounded-lg px-4 py-3 text-foreground"
                />
              </View>

              <View>
                <Text className="text-sm font-semibold text-foreground mb-2">Descrição</Text>
                <TextInput
                  placeholder="Detalhes da tarefa"
                  placeholderTextColor={colors.muted}
                  value={formData.description}
                  onChangeText={(text) => setFormData({ ...formData, description: text })}
                  multiline
                  className="border border-border rounded-lg px-4 py-3 text-foreground"
                />
              </View>

              <View>
                <Text className="text-sm font-semibold text-foreground mb-2">Prioridade</Text>
                <View className="flex-row gap-2">
                  {(["low", "medium", "high"] as const).map((priority) => (
                    <TouchableOpacity
                      key={priority}
                      onPress={() => setFormData({ ...formData, priority })}
                      className={`flex-1 py-2 rounded-lg border ${
                        formData.priority === priority
                          ? `${priorityColors[priority].bg} border-${priority === "low" ? "success" : priority === "medium" ? "warning" : "error"}`
                          : "border-border"
                      }`}
                    >
                      <Text className={`text-xs font-semibold text-center ${priorityColors[priority].text}`}>
                        {priorityColors[priority].label}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>

              <View className="flex-row gap-3">
                <Button variant="outline" className="flex-1" onPress={() => setShowModal(false)}>
                  Cancelar
                </Button>
                <Button className="flex-1" onPress={handleAddTask}>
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
