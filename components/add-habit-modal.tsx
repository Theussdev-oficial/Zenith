import { Modal, View, Text, TouchableOpacity, TextInput, ScrollView } from "react-native";
import { useColors } from "@/hooks/use-colors";
import { useState } from "react";

interface AddHabitModalProps {
  visible: boolean;
  onClose: () => void;
  onAdd: (title: string, description: string, category: string, frequency: string) => void;
}

export function AddHabitModal({ visible, onClose, onAdd }: AddHabitModalProps) {
  const colors = useColors();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("Saúde");
  const [frequency, setFrequency] = useState("daily");

  const categories = ["Saúde", "Produtividade", "Fitness", "Aprendizado", "Pessoal"];
  const frequencies = [
    { label: "Diário", value: "daily" },
    { label: "Semanal", value: "weekly" },
    { label: "Mensal", value: "monthly" },
  ];

  const handleAdd = () => {
    if (title.trim()) {
      onAdd(title, description, category, frequency);
      setTitle("");
      setDescription("");
      setCategory("Saúde");
      setFrequency("daily");
      onClose();
    }
  };

  return (
    <Modal visible={visible} animationType="slide" transparent onRequestClose={onClose}>
      <View style={{ flex: 1, backgroundColor: colors.background }}>
        <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
          <View className="p-4 pt-6">
            <View className="flex-row justify-between items-center mb-6">
              <Text className="text-2xl font-bold text-foreground">Novo Hábito</Text>
              <TouchableOpacity onPress={onClose}>
                <Text className="text-2xl text-muted">✕</Text>
              </TouchableOpacity>
            </View>

            <View className="gap-4">
              <View>
                <Text className="text-sm font-semibold text-foreground mb-2">Título *</Text>
                <TextInput
                  placeholder="Ex: Beber água"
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
                  placeholder="Descreva seu hábito..."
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
                <Text className="text-sm font-semibold text-foreground mb-2">Categoria</Text>
                <View className="flex-row flex-wrap gap-2">
                  {categories.map((cat) => (
                    <TouchableOpacity
                      key={cat}
                      onPress={() => setCategory(cat)}
                      className="px-4 py-2 rounded-lg border"
                      style={{
                        backgroundColor: category === cat ? colors.foreground : "transparent",
                        borderColor: colors.border,
                      }}
                    >
                      <Text
                        style={{
                          color: category === cat ? colors.background : colors.foreground,
                        }}
                        className="font-semibold text-sm"
                      >
                        {cat}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>

              <View>
                <Text className="text-sm font-semibold text-foreground mb-2">Frequência</Text>
                <View className="flex-row gap-2">
                  {frequencies.map((freq) => (
                    <TouchableOpacity
                      key={freq.value}
                      onPress={() => setFrequency(freq.value)}
                      className="flex-1 px-3 py-2 rounded-lg border"
                      style={{
                        backgroundColor: frequency === freq.value ? colors.foreground : "transparent",
                        borderColor: colors.border,
                      }}
                    >
                      <Text
                        style={{
                          color: frequency === freq.value ? colors.background : colors.foreground,
                        }}
                        className="font-semibold text-sm text-center"
                      >
                        {freq.label}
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
