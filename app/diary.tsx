import { Text, View, TouchableOpacity, ScrollView } from "react-native";
import { ScreenContainer } from "@/components/screen-container";
import { useColors } from "@/hooks/use-colors";
import { useDiary } from "@/hooks/use-diary";
import { AddDiaryModal } from "@/components/add-diary-modal";
import { useState } from "react";

export default function DiaryScreen() {
  const colors = useColors();
  const { entries, addEntry, deleteEntry } = useDiary();
  const [modalVisible, setModalVisible] = useState(false);

  const handleAddEntry = (content: string, mood: string) => {
    addEntry({
      date: new Date().toISOString().split("T")[0],
      mood: mood as any,
      content,
      tags: [],
      photos: [],
    });
  };

  const sortedEntries = [...entries].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  return (
    <ScreenContainer className="p-4">
      <ScrollView showsVerticalScrollIndicator={false}>
        <View className="mb-6">
          <Text className="text-4xl font-bold text-foreground">Diário</Text>
          <Text className="text-base text-muted mt-1">Registre seus sentimentos</Text>
        </View>

        <TouchableOpacity
          onPress={() => setModalVisible(true)}
          className="rounded-lg p-4 mb-6 active:opacity-80"
          style={{ backgroundColor: colors.foreground }}
        >
          <Text style={{ color: colors.background }} className="font-semibold text-center">
            + Novo Registro
          </Text>
        </TouchableOpacity>

        {sortedEntries.length === 0 ? (
          <View className="items-center justify-center py-12">
            <Text className="text-muted text-center">Nenhum registro</Text>
            <Text className="text-sm text-muted text-center mt-2">Comece a registrar seus sentimentos!</Text>
          </View>
        ) : (
          <View className="gap-3">
            {sortedEntries.map((entry) => (
              <View
                key={entry.id}
                className="bg-surface rounded-lg p-4 border border-border"
              >
                <View className="flex-row items-start justify-between mb-2">
                  <View className="flex-row items-center gap-2 flex-1">
                    <Text className="text-2xl">{entry.mood}</Text>
                    <View>
                      <Text className="text-sm font-semibold text-foreground">{entry.date}</Text>
                      <Text className="text-xs text-muted">
                        {new Date(entry.date).toLocaleDateString("pt-BR", {
                          weekday: "long",
                        })}
                      </Text>
                    </View>
                  </View>
                  <TouchableOpacity
                    onPress={() => deleteEntry(entry.id)}
                    className="w-6 h-6 items-center justify-center"
                  >
                    <Text className="text-lg text-muted">✕</Text>
                  </TouchableOpacity>
                </View>

                <Text className="text-sm text-foreground leading-relaxed mt-2">
                  {entry.content}
                </Text>
              </View>
            ))}
          </View>
        )}
      </ScrollView>

      <AddDiaryModal
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
        onAdd={handleAddEntry}
      />
    </ScreenContainer>
  );
}
