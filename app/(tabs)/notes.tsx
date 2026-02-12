import React, { useState } from "react";
import { View, Text, TouchableOpacity, Modal, TextInput, ScrollView } from "react-native";
import Animated, { FadeInDown, FadeInUp } from "react-native-reanimated";
import { ScreenContainer } from "@/components/screen-container";
import { Card } from "@/components/card";
import { Button } from "@/components/button";
import { useColors } from "@/hooks/use-colors";
import * as Haptics from "expo-haptics";

interface Note {
  id: number;
  title: string;
  content: string;
  color: string;
  date: string;
}

const MOCK_NOTES: Note[] = [
  { id: 1, title: "Ideias de Projeto", content: "Criar um app de produtividade", color: "bg-yellow-100", date: "2026-02-10" },
  { id: 2, title: "Lista de Compras", content: "Leite, pão, ovos", color: "bg-blue-100", date: "2026-02-09" },
];

const colors_palette = [
  { name: "Amarelo", value: "bg-yellow-100" },
  { name: "Rosa", value: "bg-pink-100" },
  { name: "Azul", value: "bg-blue-100" },
  { name: "Verde", value: "bg-green-100" },
  { name: "Roxo", value: "bg-purple-100" },
];

export default function NotesScreen() {
  const colors = useColors();
  const [notes, setNotes] = useState<Note[]>(MOCK_NOTES);
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [formData, setFormData] = useState({ title: "", content: "", color: "bg-yellow-100", date: "" });

  const handleAddNote = () => {
    if (!formData.title.trim() || !formData.content.trim()) return;

    if (editingId) {
      setNotes(notes.map(n => n.id === editingId ? { ...n, ...formData } : n));
    } else {
      setNotes([...notes, { id: Date.now(), ...formData }]);
    }

    setFormData({ title: "", content: "", color: "bg-yellow-100", date: "" });
    setEditingId(null);
    setShowModal(false);
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
  };

  const handleDeleteNote = (id: number) => {
    setNotes(notes.filter(n => n.id !== id));
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
  };

  return (
    <ScreenContainer className="flex-1 bg-background">
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ flexGrow: 1 }}>
        {/* Header */}
        <Animated.View entering={FadeInDown.delay(100)} className="px-6 pt-6 pb-4">
          <View className="flex-row justify-between items-center mb-4">
            <View>
              <Text className="text-3xl font-bold text-foreground">Notas</Text>
              <Text className="text-sm text-muted mt-1">Organize suas ideias</Text>
            </View>
            <Button size="sm" onPress={() => setShowModal(true)}>
              +
            </Button>
          </View>

          <Card className="gap-2">
            <Text className="text-2xl font-bold text-primary">{notes.length}</Text>
            <Text className="text-xs text-muted">Notas criadas</Text>
          </Card>
        </Animated.View>

        {/* Notes Grid */}
        <View className="px-6 flex-1">
          {notes.length === 0 ? (
            <Animated.View entering={FadeInUp} className="flex-1 justify-center items-center gap-4">
              <Text className="text-5xl">📌</Text>
              <Text className="text-lg font-semibold text-foreground">Nenhuma nota</Text>
              <Text className="text-sm text-muted text-center">Crie notas para organizar suas ideias</Text>
            </Animated.View>
          ) : (
            <View className="gap-3 pb-6">
              {notes.map((note, index) => (
                <Animated.View key={note.id} entering={FadeInUp.delay(index * 50)}>
                  <Card className={`gap-3 ${note.color}`}>
                    <View className="flex-row justify-between items-start">
                      <View className="flex-1">
                        <Text className="font-semibold text-foreground text-lg">{note.title}</Text>
                        <Text className="text-xs text-muted mt-1">{note.date}</Text>
                      </View>
                      <TouchableOpacity onPress={() => handleDeleteNote(note.id)}>
                        <Text className="text-lg">🗑️</Text>
                      </TouchableOpacity>
                    </View>
                    <Text className="text-sm text-foreground">{note.content}</Text>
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
                {editingId ? "Editar" : "Nova"} Nota
              </Text>
              <TouchableOpacity onPress={() => setShowModal(false)}>
                <Text className="text-2xl text-muted">×</Text>
              </TouchableOpacity>
            </View>

            <View className="gap-3">
              <View>
                <Text className="text-sm font-semibold text-foreground mb-2">Cor</Text>
                <View className="flex-row gap-2">
                  {colors_palette.map((color) => (
                    <TouchableOpacity
                      key={color.value}
                      onPress={() => setFormData({ ...formData, color: color.value })}
                      className={`w-10 h-10 rounded-lg border-2 ${color.value} ${
                        formData.color === color.value ? "border-foreground" : "border-border"
                      }`}
                    />
                  ))}
                </View>
              </View>

              <View>
                <Text className="text-sm font-semibold text-foreground mb-2">Título</Text>
                <TextInput
                  placeholder="Título da nota"
                  placeholderTextColor={colors.muted}
                  value={formData.title}
                  onChangeText={(text) => setFormData({ ...formData, title: text })}
                  className="border border-border rounded-lg px-4 py-3 text-foreground"
                />
              </View>

              <View>
                <Text className="text-sm font-semibold text-foreground mb-2">Conteúdo</Text>
                <TextInput
                  placeholder="Escreva sua nota..."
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
                <Button className="flex-1" onPress={handleAddNote}>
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
