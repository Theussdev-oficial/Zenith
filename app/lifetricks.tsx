import { Text, View, TouchableOpacity, ScrollView } from "react-native";
import { ScreenContainer } from "@/components/screen-container";
import { useColors } from "@/hooks/use-colors";
import { useRouter } from "expo-router";
import { useMemories } from "@/hooks/use-memories";
import { AddMemoryModal } from "@/components/add-memory-modal";
import { useState } from "react";
import { MemoryType } from "@/hooks/use-memories";

const MEMORY_ICONS: Record<MemoryType, string> = {
  filme: "🎬",
  música: "🎵",
  livro: "📚",
  série: "📺",
  jogo: "🎮",
  lugar: "📍",
  pessoa: "👤",
  momento: "✨",
  outro: "📌",
};

export default function LifeTricksScreen() {
  const colors = useColors();
  const router = useRouter();
  const { memories, addMemory, deleteMemory } = useMemories();
  const [modalVisible, setModalVisible] = useState(false);

  const handleAddMemory = (title: string, description: string, type: MemoryType, rating: number) => {
    addMemory({
      title,
      description,
      type,
      rating,
      date: new Date().toISOString().split("T")[0],
      tags: [],
    });
  };

  const sortedMemories = [...memories].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  return (
    <ScreenContainer className="p-4">
      <ScrollView showsVerticalScrollIndicator={false}>
        <View className="flex-row items-center justify-between mb-6">
          <View>
            <Text className="text-4xl font-bold text-foreground">Memórias</Text>
            <Text className="text-base text-muted mt-1">Coisas que não quer esquecer</Text>
          </View>
          <TouchableOpacity
            onPress={() => router.back()}
            className="w-10 h-10 items-center justify-center rounded-lg"
            style={{ backgroundColor: colors.surface }}
          >
            <Text className="text-lg text-foreground">←</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          onPress={() => setModalVisible(true)}
          className="rounded-lg p-4 mb-6 active:opacity-80"
          style={{ backgroundColor: colors.foreground }}
        >
          <Text style={{ color: colors.background }} className="font-semibold text-center">
            + Guardar Memória
          </Text>
        </TouchableOpacity>

        {sortedMemories.length === 0 ? (
          <View className="items-center justify-center py-12">
            <Text className="text-muted text-center">Nenhuma memória guardada</Text>
            <Text className="text-sm text-muted text-center mt-2">
              Comece guardando coisas que você não quer esquecer!
            </Text>
          </View>
        ) : (
          <View className="gap-3">
            {sortedMemories.map((memory) => (
              <View
                key={memory.id}
                className="bg-surface rounded-lg p-4 border border-border"
              >
                <View className="flex-row items-start justify-between mb-2">
                  <View className="flex-row items-center gap-2 flex-1">
                    <Text className="text-2xl">{MEMORY_ICONS[memory.type as MemoryType]}</Text>
                    <View className="flex-1">
                      <Text className="text-base font-semibold text-foreground">{memory.title}</Text>
                      <View className="flex-row items-center gap-1 mt-1">
                        {[...Array(5)].map((_, i) => (
                          <Text key={i} className="text-xs">
                            {i < memory.rating ? "⭐" : "☆"}
                          </Text>
                        ))}
                      </View>
                    </View>
                  </View>
                  <TouchableOpacity
                    onPress={() => deleteMemory(memory.id)}
                    className="w-6 h-6 items-center justify-center"
                  >
                    <Text className="text-lg text-muted">✕</Text>
                  </TouchableOpacity>
                </View>

                <Text className="text-sm text-foreground leading-relaxed mt-2">
                  {memory.description}
                </Text>
                <Text className="text-xs text-muted mt-2">{memory.date}</Text>
              </View>
            ))}
          </View>
        )}
      </ScrollView>

      <AddMemoryModal
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
        onAdd={handleAddMemory}
      />
    </ScreenContainer>
  );
}
