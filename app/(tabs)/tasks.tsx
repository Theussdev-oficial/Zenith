import React, { useState } from "react";
import { View, Text, ScrollView, TouchableOpacity, Modal, TextInput } from "react-native";
import { ScreenContainer } from "@/components/screen-container";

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
  const [tasks, setTasks] = useState<Task[]>(MOCK_TASKS);
  const [showModal, setShowModal] = useState(false);
  const [newTask, setNewTask] = useState("");
  const [priority, setPriority] = useState<"low" | "medium" | "high">("medium");

  const handleAddTask = () => {
    if (!newTask.trim()) return;
    setTasks([...tasks, { id: Date.now(), title: newTask, priority, completed: false }]);
    setNewTask("");
    setShowModal(false);
  };

  const toggleTask = (id: number) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const completedCount = tasks.filter(t => t.completed).length;

  const getPriorityColor = (p: string) => {
    switch(p) {
      case "high": return "#FF4B4B";
      case "medium": return "#FFA500";
      case "low": return "#4ADE80";
      default: return "#888888";
    }
  };

  return (
    <ScreenContainer className="flex-1 bg-zenith-bg">
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ flexGrow: 1, paddingBottom: 120 }}>
        
        {/* Header Editorial */}
        <View className="px-6 pt-12 pb-8">
          <Text className="text-zenith-secondary uppercase tracking-widest text-xs font-inter mb-2">
            Tarefas
          </Text>
          <Text className="text-white text-4xl font-archivo leading-tight">
            Organize seu{"\n"}dia.
          </Text>
        </View>

        {/* Content */}
        <View className="px-6 gap-4">
          
          {/* Stats Card */}
          <View className="w-full bg-zenith-surface border border-zenith-border rounded-3xl p-6">
            <View className="flex-row justify-between items-center">
              <View>
                <Text className="text-zenith-secondary uppercase tracking-widest text-xs mb-2">
                  Conclusão
                </Text>
                <Text className="text-white text-2xl font-mono font-bold">{completedCount}/{tasks.length}</Text>
              </View>
              <View className="w-16 h-16 rounded-full items-center justify-center bg-zenith-border">
                <Text className="text-white text-xs font-mono font-bold text-center">{tasks.length - completedCount} pendentes</Text>
              </View>
            </View>
          </View>

          {/* Tasks List */}
          <View className="gap-3">
            {tasks.map((task) => (
              <TouchableOpacity
                key={task.id}
                onPress={() => toggleTask(task.id)}
                className="bg-zenith-surface border border-zenith-border rounded-2xl p-4"
              >
                <View className="flex-row items-center justify-between">
                  <View className="flex-1 flex-row items-center gap-3">
                    <View
                      className="w-6 h-6 rounded-full items-center justify-center border-2"
                      style={{
                        borderColor: task.completed ? "#E0E0E0" : "rgba(255, 255, 255, 0.08)",
                        backgroundColor: task.completed ? "#E0E0E0" : "transparent",
                      }}
                    >
                      {task.completed && <Text className="text-zenith-bg font-bold text-xs">✓</Text>}
                    </View>
                    <View className="flex-1">
                      <Text className={`font-inter font-semibold ${task.completed ? "text-zenith-secondary line-through" : "text-white"}`}>
                        {task.title}
                      </Text>
                    </View>
                  </View>
                  <View
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: getPriorityColor(task.priority) }}
                  />
                </View>
              </TouchableOpacity>
            ))}
          </View>

          {/* Add Button */}
          <TouchableOpacity
            onPress={() => setShowModal(true)}
            className="rounded-2xl py-4 items-center border border-zenith-border"
          >
            <Text className="text-white font-inter font-semibold">+ Nova Tarefa</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* Modal */}
      <Modal visible={showModal} transparent animationType="slide">
        <View className="flex-1 bg-black/50 justify-end">
          <View className="bg-zenith-surface rounded-t-3xl p-6 gap-4 border-t border-zenith-border">
            <View className="flex-row justify-between items-center mb-2">
              <Text className="text-2xl font-archivo text-white">Nova Tarefa</Text>
              <TouchableOpacity onPress={() => setShowModal(false)}>
                <Text className="text-2xl text-zenith-secondary">×</Text>
              </TouchableOpacity>
            </View>

            <TextInput
              placeholder="Descrição da tarefa"
              placeholderTextColor="#888888"
              value={newTask}
              onChangeText={setNewTask}
              className="border border-zenith-border rounded-2xl px-4 py-3 text-white"
            />

            <View>
              <Text className="text-zenith-secondary uppercase tracking-widest text-xs mb-2">Prioridade</Text>
              <View className="flex-row gap-2">
                {(["low", "medium", "high"] as const).map((p) => (
                  <TouchableOpacity
                    key={p}
                    onPress={() => setPriority(p)}
                    className="flex-1 py-2 rounded-lg border"
                    style={{
                      borderColor: priority === p ? getPriorityColor(p) : "rgba(255, 255, 255, 0.08)",
                      backgroundColor: priority === p ? getPriorityColor(p) + "20" : "transparent",
                    }}
                  >
                    <Text className="text-xs font-inter font-semibold text-center text-white capitalize">{p}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            <View className="flex-row gap-3">
              <TouchableOpacity
                onPress={() => setShowModal(false)}
                className="flex-1 border border-zenith-border rounded-2xl py-3 items-center"
              >
                <Text className="text-white font-inter font-semibold">Cancelar</Text>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={handleAddTask}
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
