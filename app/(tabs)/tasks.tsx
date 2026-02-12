import React, { useState } from "react";
import { View, Text, ScrollView, TouchableOpacity, Modal, TextInput } from "react-native";
import Animated, { FadeInDown, FadeInUp } from "react-native-reanimated";
import { ScreenContainer } from "@/components/screen-container";
import { PremiumCard } from "@/components/premium-card";
import { useColors } from "@/hooks/use-colors";
import * as Haptics from "expo-haptics";

interface Task {
  id: number;
  title: string;
  priority: "low" | "medium" | "high";
  completed: boolean;
}

const MOCK_TASKS: Task[] = [
  { id: 1, title: "Finalizar projeto", priority: "high", completed: false },
  { id: 2, title: "Revisar código", priority: "medium", completed: true },
  { id: 3, title: "Responder emails", priority: "low", completed: false },
];

export default function TasksScreen() {
  const colors = useColors();
  const [tasks, setTasks] = useState<Task[]>(MOCK_TASKS);
  const [showModal, setShowModal] = useState(false);
  const [newTask, setNewTask] = useState("");
  const [priority, setPriority] = useState<"low" | "medium" | "high">("medium");

  const handleAddTask = () => {
    if (!newTask.trim()) return;
    setTasks([...tasks, { id: Date.now(), title: newTask, priority, completed: false }]);
    setNewTask("");
    setShowModal(false);
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
  };

  const toggleTask = (id: number) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  };

  const completedCount = tasks.filter(t => t.completed).length;

  const getPriorityColor = (p: string) => {
    switch(p) {
      case "high": return colors.error;
      case "medium": return "#FFA500";
      case "low": return colors.success;
      default: return colors.muted;
    }
  };

  return (
    <ScreenContainer className="flex-1 bg-background">
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ flexGrow: 1, paddingBottom: 100 }}>
        {/* Header */}
        <Animated.View entering={FadeInDown.delay(100)} className="px-6 pt-12 pb-8">
          <Text className="text-xs text-muted uppercase tracking-widest">Tarefas</Text>
          <Text className="text-4xl font-black text-foreground mt-2">Organize seu{"\n"}dia.</Text>
        </Animated.View>

        {/* Stats */}
        <View className="px-6 gap-4 pb-8">
          <PremiumCard animated delay={150}>
            <View className="flex-row justify-between items-center">
              <View>
                <Text className="text-xs text-muted uppercase tracking-widest mb-2">Conclusão</Text>
                <Text className="text-3xl font-mono font-bold text-foreground">{completedCount}/{tasks.length}</Text>
              </View>
              <View
                className="w-16 h-16 rounded-full items-center justify-center"
                style={{ backgroundColor: colors.border }}
              >
                <Text className="text-sm font-bold text-foreground">{tasks.length - completedCount} pendentes</Text>
              </View>
            </View>
          </PremiumCard>

          {/* Tasks List */}
          <View className="gap-3">
            {tasks.map((task, index) => (
              <Animated.View key={task.id} entering={FadeInUp.delay(200 + index * 50)}>
                <PremiumCard onPress={() => toggleTask(task.id)}>
                  <View className="flex-row items-center justify-between">
                    <View className="flex-1 flex-row items-center gap-3">
                      <View
                        className="w-6 h-6 rounded-full items-center justify-center border-2"
                        style={{
                          borderColor: task.completed ? colors.primary : colors.border,
                          backgroundColor: task.completed ? colors.primary : "transparent",
                        }}
                      >
                        {task.completed && <Text className="text-background font-bold text-xs">✓</Text>}
                      </View>
                      <View className="flex-1">
                        <Text className={`font-semibold ${task.completed ? "text-muted line-through" : "text-foreground"}`}>{task.title}</Text>
                      </View>
                    </View>
                    <View
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: getPriorityColor(task.priority) }}
                    />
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
            <Text className="text-foreground font-semibold">+ Nova Tarefa</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* Modal */}
      <Modal visible={showModal} transparent animationType="slide">
        <View className="flex-1 bg-black/50 justify-end">
          <Animated.View entering={FadeInUp} className="bg-surface rounded-t-3xl p-6 gap-4" style={{ borderTopColor: colors.border, borderTopWidth: 1 }}>
            <View className="flex-row justify-between items-center mb-2">
              <Text className="text-2xl font-black text-foreground">Nova Tarefa</Text>
              <TouchableOpacity onPress={() => setShowModal(false)}>
                <Text className="text-2xl text-muted">×</Text>
              </TouchableOpacity>
            </View>

            <TextInput
              placeholder="Descrição da tarefa"
              placeholderTextColor={colors.muted}
              value={newTask}
              onChangeText={setNewTask}
              className="border rounded-2xl px-4 py-3 text-foreground"
              style={{ borderColor: colors.border }}
            />

            <View>
              <Text className="text-xs text-muted uppercase tracking-widest mb-2">Prioridade</Text>
              <View className="flex-row gap-2">
                {(["low", "medium", "high"] as const).map((p) => (
                  <TouchableOpacity
                    key={p}
                    onPress={() => setPriority(p)}
                    className="flex-1 py-2 rounded-lg border"
                    style={{
                      borderColor: priority === p ? getPriorityColor(p) : colors.border,
                      backgroundColor: priority === p ? getPriorityColor(p) + "20" : "transparent",
                    }}
                  >
                    <Text className="text-xs font-semibold text-center text-foreground capitalize">{p}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            <View className="flex-row gap-3">
              <TouchableOpacity
                onPress={() => setShowModal(false)}
                className="flex-1 border rounded-2xl py-3 items-center"
                style={{ borderColor: colors.border }}
              >
                <Text className="text-foreground font-semibold">Cancelar</Text>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={handleAddTask}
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
