import { Modal, View, Text, TouchableOpacity, TextInput, ScrollView } from "react-native";
import { useColors } from "@/hooks/use-colors";
import { useState } from "react";

interface AddTaskModalProps {
  visible: boolean;
  onClose: () => void;
  onAdd: (title: string, description: string, priority: string) => void;
}

export function AddTaskModal({ visible, onClose, onAdd }: AddTaskModalProps) {
  const colors = useColors();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("medium");

  const priorities = [
    { label: "Baixa", value: "low" },
    { label: "Média", value: "medium" },
    { label: "Alta", value: "high" },
  ];

  const handleAdd = () => {
    if (title.trim()) {
      onAdd(title, description, priority);
      setTitle("");
      setDescription("");
      setPriority("medium");
      onClose();
    }
  };

  return (
    <Modal visible={visible} animationType="slide" transparent onRequestClose={onClose}>
      <View style={{ flex: 1, backgroundColor: colors.background }}>
        <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
          <View className="p-4 pt-6">
            <View className="flex-row justify-between items-center mb-6">
              <Text className="text-2xl font-bold text-foreground">Nova Tarefa</Text>
              <TouchableOpacity onPress={onClose}>
                <Text className="text-2xl text-muted">✕</Text>
              </TouchableOpacity>
            </View>

            <View className="gap-4">
              <View>
                <Text className="text-sm font-semibold text-foreground mb-2">Título *</Text>
                <TextInput
                  placeholder="Ex: Estudar React"
                  placeholderTextColor={colors.muted}
                  value={title}
                  onChangeText={setTitle}
                  className="border border-border rounded-lg p-3 text-foreground"
                  style={{ borderColor: colors.border, color: colors.foreground }}
                />
              </View>

              <View>
                <Text className="text-sm font-semibold text-foreground mb-2">Descrição</Text>
                <TextInput
                  placeholder="Descreva a tarefa..."
                  placeholderTextColor={colors.muted}
                  value={description}
                  onChangeText={setDescription}
                  multiline
                  numberOfLines={3}
                  className="border border-border rounded-lg p-3 text-foreground"
                  style={{ borderColor: colors.border, color: colors.foreground }}
                />
              </View>

              <View>
                <Text className="text-sm font-semibold text-foreground mb-2">Prioridade</Text>
                <View className="flex-row gap-2">
                  {priorities.map((p) => (
                    <TouchableOpacity
                      key={p.value}
                      onPress={() => setPriority(p.value)}
                      className="flex-1 px-3 py-2 rounded-lg border"
                      style={{
                        backgroundColor: priority === p.value ? colors.foreground : "transparent",
                        borderColor: colors.border,
                      }}
                    >
                      <Text
                        style={{
                          color: priority === p.value ? colors.background : colors.foreground,
                        }}
                        className="font-semibold text-sm text-center"
                      >
                        {p.label}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>

              <View className="flex-row gap-2 mt-6">
                <TouchableOpacity
                  onPress={onClose}
                  className="flex-1 rounded-lg p-3 border"
                  style={{ borderColor: colors.border }}
                >
                  <Text className="text-foreground font-semibold text-center">Cancelar</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={handleAdd}
                  className="flex-1 rounded-lg p-3"
                  style={{ backgroundColor: colors.foreground }}
                >
                  <Text style={{ color: colors.background }} className="font-semibold text-center">
                    Adicionar
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </ScrollView>
      </View>
    </Modal>
  );
}
