import { Modal, View, Text, TouchableOpacity, TextInput, ScrollView } from "react-native";
import { useColors } from "@/hooks/use-colors";
import { useState } from "react";
import { MemoryType } from "@/hooks/use-memories";

interface AddMemoryModalProps {
  visible: boolean;
  onClose: () => void;
  onAdd: (title: string, description: string, type: MemoryType, rating: number) => void;
}

const MEMORY_TYPES: { label: string; value: MemoryType; icon: string }[] = [
  { label: "Filme", value: "filme", icon: "🎬" },
  { label: "Música", value: "música", icon: "🎵" },
  { label: "Livro", value: "livro", icon: "📚" },
  { label: "Série", value: "série", icon: "📺" },
  { label: "Jogo", value: "jogo", icon: "🎮" },
  { label: "Lugar", value: "lugar", icon: "📍" },
  { label: "Pessoa", value: "pessoa", icon: "👤" },
  { label: "Momento", value: "momento", icon: "✨" },
];

export function AddMemoryModal({ visible, onClose, onAdd }: AddMemoryModalProps) {
  const colors = useColors();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [type, setType] = useState<MemoryType>("filme");
  const [rating, setRating] = useState(5);

  const handleAdd = () => {
    if (title.trim() && description.trim()) {
      onAdd(title, description, type, rating);
      setTitle("");
      setDescription("");
      setType("filme");
      setRating(5);
      onClose();
    }
  };

  return (
    <Modal visible={visible} animationType="slide" transparent onRequestClose={onClose}>
      <View style={{ flex: 1, backgroundColor: colors.background }}>
        <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
          <View className="p-4 pt-6">
            <View className="flex-row justify-between items-center mb-6">
              <Text className="text-2xl font-bold text-foreground">Guardar Memória</Text>
              <TouchableOpacity onPress={onClose}>
                <Text className="text-2xl text-muted">✕</Text>
              </TouchableOpacity>
            </View>

            <View className="gap-4">
              <View>
                <Text className="text-sm font-semibold text-foreground mb-2">Título *</Text>
                <TextInput
                  placeholder="Ex: Inception"
                  placeholderTextColor={colors.muted}
                  value={title}
                  onChangeText={setTitle}
                  className="border border-border rounded-lg p-3 text-foreground"
                  style={{ borderColor: colors.border, color: colors.foreground }}
                />
              </View>

              <View>
                <Text className="text-sm font-semibold text-foreground mb-2">Tipo</Text>
                <View className="flex-row flex-wrap gap-2">
                  {MEMORY_TYPES.map((t) => (
                    <TouchableOpacity
                      key={t.value}
                      onPress={() => setType(t.value)}
                      className="px-3 py-2 rounded-lg border"
                      style={{
                        backgroundColor: type === t.value ? colors.foreground : "transparent",
                        borderColor: colors.border,
                      }}
                    >
                      <Text
                        style={{
                          color: type === t.value ? colors.background : colors.foreground,
                        }}
                        className="font-semibold text-xs"
                      >
                        {t.icon} {t.label}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>

              <View>
                <Text className="text-sm font-semibold text-foreground mb-2">Descrição *</Text>
                <TextInput
                  placeholder="Descreva seus pensamentos..."
                  placeholderTextColor={colors.muted}
                  value={description}
                  onChangeText={setDescription}
                  multiline
                  numberOfLines={6}
                  className="border border-border rounded-lg p-3 text-foreground"
                  style={{
                    borderColor: colors.border,
                    color: colors.foreground,
                    textAlignVertical: "top",
                  }}
                />
              </View>

              <View>
                <Text className="text-sm font-semibold text-foreground mb-2">Classificação</Text>
                <View className="flex-row justify-between items-center">
                  {[1, 2, 3, 4, 5].map((r) => (
                    <TouchableOpacity
                      key={r}
                      onPress={() => setRating(r)}
                      className="p-2"
                    >
                      <Text className="text-2xl">{rating >= r ? "⭐" : "☆"}</Text>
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
                    Salvar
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
