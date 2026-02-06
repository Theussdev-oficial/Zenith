import { Text, View, TouchableOpacity, ScrollView } from "react-native";
import { ScreenContainer } from "@/components/screen-container";
import { useColors } from "@/hooks/use-colors";
import { useTasks } from "@/hooks/use-tasks";
import { AddTaskModal } from "@/components/add-task-modal";
import { useState } from "react";

export default function TasksScreen() {
  const colors = useColors();
  const { tasks, addTask, deleteTask, toggleTaskStatus } = useTasks();
  const [modalVisible, setModalVisible] = useState(false);

  const handleAddTask = (title: string, description: string, priority: string) => {
    addTask({
      title,
      description,
      priority: priority as "low" | "medium" | "high",
      status: "pending",
      dueDate: "",
      tags: [],
      isRecurring: false,
    });
  };

  const todayTasks = tasks.filter((t) => t.status !== "completed");
  const completedTasks = tasks.filter((t) => t.status === "completed");

  return (
    <ScreenContainer className="p-4">
      <ScrollView showsVerticalScrollIndicator={false}>
        <View className="mb-6">
          <Text className="text-4xl font-bold text-foreground">Tarefas</Text>
          <Text className="text-base text-muted mt-1">Organize suas atividades</Text>
        </View>

        <TouchableOpacity
          onPress={() => setModalVisible(true)}
          className="rounded-lg p-4 mb-6 active:opacity-80"
          style={{ backgroundColor: colors.foreground }}
        >
          <Text style={{ color: colors.background }} className="font-semibold text-center">
            + Nova Tarefa
          </Text>
        </TouchableOpacity>

        {tasks.length === 0 ? (
          <View className="items-center justify-center py-12">
            <Text className="text-muted text-center">Nenhuma tarefa criada</Text>
            <Text className="text-sm text-muted text-center mt-2">Comece adicionando suas tarefas!</Text>
          </View>
        ) : (
          <View className="gap-2">
            {todayTasks.map((task) => (
              <TouchableOpacity
                key={task.id}
                className="bg-surface rounded-lg p-4 border border-border flex-row items-start gap-3 active:opacity-70"
              >
                <TouchableOpacity
                  onPress={() => toggleTaskStatus(task.id)}
                  className="w-6 h-6 rounded border-2 items-center justify-center flex-shrink-0 mt-1"
                  style={{ borderColor: colors.border }}
                >
                  <Text className="text-sm font-bold" style={{ color: colors.muted }}>
                    ○
                  </Text>
                </TouchableOpacity>

                <View className="flex-1">
                  <Text className="text-base font-semibold text-foreground">{task.title}</Text>
                  {task.description && (
                    <Text className="text-sm text-muted mt-1">{task.description}</Text>
                  )}
                  <View className="flex-row gap-2 mt-2">
                    <View
                      className="px-2 py-1 rounded text-xs font-semibold"
                      style={{
                        backgroundColor:
                          task.priority === "high"
                            ? colors.error
                            : task.priority === "medium"
                              ? colors.warning
                              : colors.border,
                      }}
                    >
                      <Text
                        style={{
                          color:
                            task.priority === "high" ? colors.background : colors.foreground,
                        }}
                      >
                        {task.priority === "high" ? "Alta" : task.priority === "medium" ? "Média" : "Baixa"}
                      </Text>
                    </View>
                  </View>
                </View>

                <TouchableOpacity
                  onPress={() => deleteTask(task.id)}
                  className="w-6 h-6 items-center justify-center"
                >
                  <Text className="text-lg text-muted">✕</Text>
                </TouchableOpacity>
              </TouchableOpacity>
            ))}

            {completedTasks.length > 0 && (
              <View className="mt-6">
                <Text className="text-sm font-semibold text-muted mb-3">
                  Concluídas ({completedTasks.length})
                </Text>
                {completedTasks.map((task) => (
                  <TouchableOpacity
                    key={task.id}
                    className="bg-surface rounded-lg p-4 border border-border flex-row items-start gap-3 active:opacity-70 mb-2"
                  >
                    <TouchableOpacity
                      onPress={() => toggleTaskStatus(task.id)}
                      className="w-6 h-6 rounded border-2 items-center justify-center flex-shrink-0 mt-1"
                      style={{ backgroundColor: colors.foreground, borderColor: colors.foreground }}
                    >
                      <Text className="text-xs font-bold" style={{ color: colors.background }}>
                        ✓
                      </Text>
                    </TouchableOpacity>

                    <View className="flex-1">
                      <Text
                        className="text-base font-semibold line-through"
                        style={{ color: colors.muted }}
                      >
                        {task.title}
                      </Text>
                    </View>

                    <TouchableOpacity
                      onPress={() => deleteTask(task.id)}
                      className="w-6 h-6 items-center justify-center"
                    >
                      <Text className="text-lg text-muted">✕</Text>
                    </TouchableOpacity>
                  </TouchableOpacity>
                ))}
              </View>
            )}
          </View>
        )}
      </ScrollView>

      <AddTaskModal visible={modalVisible} onClose={() => setModalVisible(false)} onAdd={handleAddTask} />
    </ScreenContainer>
  );
}
