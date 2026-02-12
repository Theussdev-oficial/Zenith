import React, { useState } from "react";
import { View, Text, TouchableOpacity, Modal, TextInput, ScrollView } from "react-native";
import Animated, { FadeInDown, FadeInUp } from "react-native-reanimated";
import { ScreenContainer } from "@/components/screen-container";
import { Card } from "@/components/card";
import { Button } from "@/components/button";
import { useColors } from "@/hooks/use-colors";
import * as Haptics from "expo-haptics";

interface DiaryEntry {
  id: number;
  title: string;
  content: string;
  mood: string;
  date: string;
}

const MOCK_ENTRIES: DiaryEntry[] = [
  { id: 1, title: "Dia Produtivo", content: "Consegui finalizar o projeto", mood: "😊", date: "2026-02-10" },
  { id: 2, title: "Reflexão", content: "Dia para pensar sobre objetivos", mood: "🤔", date: "2026-02-09" },
];

const moods = ["😊", "😔", "😤", "😴", "🤔", "😍", "😱"];

export default function DiaryScreen() {
  const colors = useColors();
  const [entries, setEntries] = useState<DiaryEntry[]>(MOCK_ENTRIES);
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [formData, setFormData] = useState({ title: "", content: "", mood: "😊", date: "" });

  const handleAddEntry = () => {
    if (!formData.title.trim() || !formData.content.trim()) return;

    if (editingId) {
      setEntries(entries.map(e => e.id === editingId ? { ...e, ...formData } : e));
    } else {
      setEntries([...entries, { id: Date.now(), ...formData }]);
    }

    setFormData({ title: "", content: "", mood: "😊", date: "" });
    setEditingId(null);
    setShowModal(false);
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
  };

  const handleDeleteEntry = (id: number) => {
    setEntries(entries.filter(e => e.id !== id));
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
  };

  return (
    <ScreenContainer className="flex-1 bg-background">
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ flexGrow: 1 }}>
        {/* Header */}
        <Animated.View entering={FadeInDown.delay(100)} className="px-6 pt-6 pb-4">
          <View className="flex-row justify-between items-center mb-4">
            <View>
              <Text className="text-3xl font-bold text-foreground">Diário</Text>
              <Text className="text-sm text-muted mt-1">Registre seus momentos</Text>
            </View>
            <Button size="sm" onPress={() => setShowModal(true)}>
              +
            </Button>
          </View>

          <Card className="gap-2">
            <Text className="text-2xl font-bold text-primary">{entries.length}</Text>
            <Text className="text-xs text-muted">Entradas registradas</Text>
          </Card>
        </Animated.View>

        {/* Entries List */}
        <View className="px-6 flex-1">
          {entries.length === 0 ? (
            <Animated.View entering={FadeInUp} className="flex-1 justify-center items-center gap-4">
              <Text className="text-5xl">📔</Text>
              <Text className="text-lg font-semibold text-foreground">Nenhuma entrada</Text>
              <Text className="text-sm text-muted text-center">Comece a escrever seus pensamentos</Text>
            </Animated.View>
          ) : (
            <View className="gap-3 pb-6">
              {entries.map((entry, index) => (
                <Animated.View key={entry.id} entering={FadeInUp.delay(index * 50)}>
                  <Card className="gap-3">
                    <View className="flex-row justify-between items-start">
                      <View className="flex-1">
                        <View className="flex-row items-center gap-2">
                          <Text className="text-2xl">{entry.mood}</Text>
                          <Text className="font-semibold text-foreground text-lg">{entry.title}</Text>
                        </View>
                        <Text className="text-xs text-muted mt-2">{entry.date}</Text>
                      </View>
                      <TouchableOpacity onPress={() => handleDeleteEntry(entry.id)}>
                        <Text className="text-lg">🗑️</Text>
                      </TouchableOpacity>
                    </View>
                    <Text className="text-sm text-foreground leading-relaxed">{entry.content}</Text>
                  </Card>
                </Animated.View>
              ))}
            </View>
          )}
        </View>
      </ScrollView>

      {/* Add/Edit Modal */}
      <Modal visible={showModal} transparent animationType="slide">
        <View className="flex-1 bg-black/50 justify-end">
          <Animated.View entering={FadeInUp} className="bg-background rounded-t-3xl p-6 gap-4">
            <View className="flex-row justify-between items-center mb-2">
              <Text className="text-2xl font-bold text-foreground">
                {editingId ? "Editar" : "Nova"} Entrada
              </Text>
              <TouchableOpacity onPress={() => setShowModal(false)}>
                <Text className="text-2xl text-muted">×</Text>
              </TouchableOpacity>
            </View>

            <View className="gap-3">
              <View>
                <Text className="text-sm font-semibold text-foreground mb-2">Como você se sente?</Text>
                <View className="flex-row gap-2 flex-wrap">
                  {moods.map((mood) => (
                    <TouchableOpacity
                      key={mood}
                      onPress={() => setFormData({ ...formData, mood })}
                      className={`w-12 h-12 rounded-lg items-center justify-center border-2 ${
                        formData.mood === mood ? "border-primary bg-primary/10" : "border-border"
                      }`}
                    >
                      <Text className="text-2xl">{mood}</Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>

              <View>
                <Text className="text-sm font-semibold text-foreground mb-2">Título</Text>
                <TextInput
                  placeholder="Ex: Dia Produtivo"
                  placeholderTextColor={colors.muted}
                  value={formData.title}
                  onChangeText={(text) => setFormData({ ...formData, title: text })}
                  className="border border-border rounded-lg px-4 py-3 text-foreground"
                />
              </View>

              <View>
                <Text className="text-sm font-semibold text-foreground mb-2">O que você pensa?</Text>
                <TextInput
                  placeholder="Escreva seus pensamentos..."
                  placeholderTextColor={colors.muted}
                  value={formData.content}
                  onChangeText={(text) => setFormData({ ...formData, content: text })}
                  multiline
                  numberOfLines={5}
                  className="border border-border rounded-lg px-4 py-3 text-foreground"
                  textAlignVertical="top"
                />
              </View>

              <View className="flex-row gap-3">
                <Button variant="outline" className="flex-1" onPress={() => setShowModal(false)}>
                  Cancelar
                </Button>
                <Button className="flex-1" onPress={handleAddEntry}>
                  {editingId ? "Atualizar" : "Criar"}
                </Button>
              </View>
            </View>
          </Animated.View>
        </View>
      </Modal>
    </ScreenContainer>
  );
}
