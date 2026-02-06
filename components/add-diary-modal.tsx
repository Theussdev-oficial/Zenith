import { Modal, View, Text, TouchableOpacity, TextInput, ScrollView } from "react-native";
import { useColors } from "@/hooks/use-colors";
import { useState } from "react";

interface AddDiaryModalProps {
  visible: boolean;
  onClose: () => void;
  onAdd: (content: string, mood: string) => void;
}

const MOODS = ["😢", "😕", "😐", "🙂", "😄", "🤩"];

export function AddDiaryModal({ visible, onClose, onAdd }: AddDiaryModalProps) {
  const colors = useColors();
  const [content, setContent] = useState("");
  const [mood, setMood] = useState("🙂");

  const handleAdd = () => {
    if (content.trim()) {
      onAdd(content, mood);
      setContent("");
      setMood("🙂");
      onClose();
    }
  };

  return (
    <Modal visible={visible} animationType="slide" transparent onRequestClose={onClose}>
      <View style={{ flex: 1, backgroundColor: colors.background }}>
        <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
          <View className="p-4 pt-6">
            <View className="flex-row justify-between items-center mb-6">
              <Text className="text-2xl font-bold text-foreground">Novo Registro</Text>
              <TouchableOpacity onPress={onClose}>
                <Text className="text-2xl text-muted">✕</Text>
              </TouchableOpacity>
            </View>

            <View className="gap-4">
              <View>
                <Text className="text-sm font-semibold text-foreground mb-3">Como você está se sentindo?</Text>
                <View className="flex-row justify-around">
                  {MOODS.map((m) => (
                    <TouchableOpacity
                      key={m}
                      onPress={() => setMood(m)}
                      className="p-3 rounded-lg"
                      style={{
                        backgroundColor: mood === m ? colors.foreground : colors.surface,
                        borderWidth: mood === m ? 0 : 1,
                        borderColor: colors.border,
                      }}
                    >
                      <Text className="text-3xl">{m}</Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>

              <View>
                <Text className="text-sm font-semibold text-foreground mb-2">O que você pensa?</Text>
                <TextInput
                  placeholder="Escreva seus pensamentos..."
                  placeholderTextColor={colors.muted}
                  value={content}
                  onChangeText={setContent}
                  multiline
                  numberOfLines={8}
                  className="border border-border rounded-lg p-3 text-foreground"
                  style={{
                    borderColor: colors.border,
                    color: colors.foreground,
                    textAlignVertical: "top",
                  }}
                />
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
