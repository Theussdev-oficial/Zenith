import { View, Text, TouchableOpacity } from "react-native";
import { Task } from "@/shared/types";

interface TaskCardProps {
  task: Task;
  onPress?: () => void;
  onComplete?: () => void;
}

const priorityColors = {
  low: "bg-blue-100 text-blue-800",
  medium: "bg-yellow-100 text-yellow-800",
  high: "bg-red-100 text-red-800",
};

export function TaskCard({ task, onPress, onComplete }: TaskCardProps) {
  return (
    <TouchableOpacity
      onPress={onPress}
      className="bg-surface rounded-lg p-4 mb-3 flex-row items-start gap-3 active:opacity-70"
    >
      <TouchableOpacity
        onPress={onComplete}
        className={`w-6 h-6 rounded border-2 items-center justify-center flex-shrink-0 mt-1 ${
          task.status === "completed" ? "bg-success border-success" : "border-border"
        }`}
      >
        {task.status === "completed" && <Text className="text-white font-bold">✓</Text>}
      </TouchableOpacity>

      <View className="flex-1">
        <Text
          className={`text-base font-semibold ${
            task.status === "completed" ? "text-muted line-through" : "text-foreground"
          }`}
        >
          {task.title}
        </Text>
        {task.description && (
          <Text className="text-sm text-muted mt-1 line-clamp-2">{task.description}</Text>
        )}
        <View className="flex-row gap-2 mt-2">
          <View
            className={`px-2 py-1 rounded text-xs font-semibold ${
              task.priority === "high"
                ? "bg-error"
                : task.priority === "medium"
                  ? "bg-warning"
                  : "bg-border"
            }`}
          >
            <Text className={task.priority === "high" ? "text-white" : "text-foreground"}>
              {task.priority === "high" ? "Alta" : task.priority === "medium" ? "Média" : "Baixa"}
            </Text>
          </View>
          {task.dueDate && (
            <Text className="text-xs text-muted">📅 {task.dueDate}</Text>
          )}
        </View>
      </View>
    </TouchableOpacity>
  );
}
