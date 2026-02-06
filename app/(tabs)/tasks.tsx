import { Text, View, TouchableOpacity, ScrollView } from "react-native";
import { ScreenContainer } from "@/components/screen-container";
import { useAppContext } from "@/lib/app-context";
import { useColors } from "@/hooks/use-colors";

export default function TasksScreen() {
  const colors = useColors();
  const { state } = useAppContext();
  const tasks = state.tasks;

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
                <View
                  className="w-6 h-6 rounded border-2 items-center justify-center flex-shrink-0 mt-1"
                  style={{ borderColor: colors.border }}
                >
                  <Text className="text-sm font-bold" style={{ color: colors.muted }}>
                    ○
                  </Text>
                </View>

                <View className="flex-1">
                  <Text className="text-base font-semibold text-foreground">{task.title}</Text>
                  {task.description && (
                    <Text className="text-sm text-muted mt-1 line-clamp-2">{task.description}</Text>
                  )}
                </View>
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
                    <View
                      className="w-6 h-6 rounded border-2 items-center justify-center flex-shrink-0 mt-1"
                      style={{ backgroundColor: colors.foreground, borderColor: colors.foreground }}
                    >
                      <Text className="text-xs font-bold" style={{ color: colors.background }}>
                        ✓
                      </Text>
                    </View>

                    <View className="flex-1">
                      <Text
                        className="text-base font-semibold line-through"
                        style={{ color: colors.muted }}
                      >
                        {task.title}
                      </Text>
                    </View>
                  </TouchableOpacity>
                ))}
              </View>
            )}
          </View>
        )}
      </ScrollView>
    </ScreenContainer>
  );
}
