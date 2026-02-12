import React, { useState } from "react";
import { View, Text, ScrollView, TouchableOpacity, TextInput, Modal } from "react-native";
import { ScreenContainer } from "@/components/screen-container";
import { Edit2, Trash, Add } from "iconsax-react-native";
import Animated, { FadeInDown } from "react-native-reanimated";

interface Note {
  id: string;
  title: string;
  content: string;
  color: string;
}

export default function NotesScreen() {
  const [notes, setNotes] = useState<Note[]>([
    {
      id: "1",
      title: "Ideias do projeto",
      content: "Implementar sistema de notificações push",
      color: "#FF6B6B",
    },
    {
      id: "2",
      title: "Lembretes",
      content: "Revisar código antes de fazer commit",
      color: "#4ECDC4",
    },
  ]);

  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState({ title: "", content: "", color: "#FF6B6B" });

  const colors = ["#FF6B6B", "#4ECDC4", "#FFE66D", "#95E1D3", "#C7CEEA", "#FFDAB9"];

  const handleAddNote = () => {
    if (!formData.title || !formData.content) return;

    if (editingId) {
      setNotes(notes.map(n => n.id === editingId ? { ...n, ...formData } : n));
      setEditingId(null);
    } else {
      const newNote: Note = {
        id: Date.now().toString(),
        ...formData,
      };
      setNotes([newNote, ...notes]);
    }

    setFormData({ title: "", content: "", color: "#FF6B6B" });
    setShowModal(false);
  };

  const handleEdit = (note: Note) => {
    setFormData({ title: note.title, content: note.content, color: note.color });
    setEditingId(note.id);
    setShowModal(true);
  };

  const handleDelete = (id: string) => {
    setNotes(notes.filter(n => n.id !== id));
  };

  return (
    <ScreenContainer className="flex-1 bg-zenith-bg">
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ flexGrow: 1, paddingBottom: 120 }}>
        <Animated.View entering={FadeInDown.delay(100)} className="px-6 pt-12 pb-8">
          <Text className="text-zenith-secondary uppercase tracking-widest text-xs font-inter mb-2">Notas</Text>
          <Text className="text-white text-4xl font-archivo leading-tight">Organize suas{"\n"}ideias.</Text>
        </Animated.View>

        <View className="px-6 gap-4">
          {/* Add Button */}
          <TouchableOpacity
            onPress={() => {
              setEditingId(null);
              setFormData({ title: "", content: "", color: "#FF6B6B" });
              setShowModal(true);
            }}
            className="rounded-2xl py-4 items-center border border-zenith-border flex-row justify-center gap-2"
          >
            <Add size={20} color="#E0E0E0" />
            <Text className="text-white font-inter font-semibold">Nova Nota</Text>
          </TouchableOpacity>

          {/* Notes Grid */}
          <View className="gap-4">
            {notes.map((note) => (
              <Animated.View
                key={note.id}
                entering={FadeInDown.delay(200)}
                className="rounded-2xl p-4 border border-zenith-border"
                style={{ backgroundColor: note.color + "20" }}
              >
                <View className="flex-row justify-between items-start mb-3">
                  <View className="flex-1">
                    <Text className="text-white text-lg font-archivo font-bold mb-1">{note.title}</Text>
                  </View>
                  <View
                    className="w-4 h-4 rounded-full"
                    style={{ backgroundColor: note.color }}
                  />
                </View>

                <Text className="text-zenith-secondary text-sm font-inter mb-4 leading-relaxed">{note.content}</Text>

                <View className="flex-row gap-2">
                  <TouchableOpacity
                    onPress={() => handleEdit(note)}
                    className="flex-1 rounded-lg py-2 items-center border border-zenith-border"
                  >
                    <Edit2 size={16} color="#888888" />
                  </TouchableOpacity>
                  <TouchableOpacity
                    onPress={() => handleDelete(note.id)}
                    className="flex-1 rounded-lg py-2 items-center border border-red-500/20 bg-red-500/10"
                  >
                    <Trash size={16} color="#EF4444" />
                  </TouchableOpacity>
                </View>
              </Animated.View>
            ))}
          </View>
        </View>
      </ScrollView>

      {/* Modal */}
      <Modal visible={showModal} animationType="slide" transparent>
        <View className="flex-1 bg-black/50 justify-end">
          <View className="bg-zenith-surface rounded-t-3xl p-6 gap-4">
            <Text className="text-white text-2xl font-archivo font-bold">
              {editingId ? "Editar Nota" : "Nova Nota"}
            </Text>

            {/* Title Input */}
            <View className="gap-2">
              <Text className="text-zenith-secondary text-xs font-inter">Título</Text>
              <TextInput
                placeholder="Título da nota"
                placeholderTextColor="#888888"
                value={formData.title}
                onChangeText={(text) => setFormData({ ...formData, title: text })}
                className="bg-zenith-bg border border-zenith-border rounded-xl px-4 py-3 text-white font-inter"
              />
            </View>

            {/* Content Input */}
            <View className="gap-2">
              <Text className="text-zenith-secondary text-xs font-inter">Conteúdo</Text>
              <TextInput
                placeholder="Escreva sua nota aqui..."
                placeholderTextColor="#888888"
                value={formData.content}
                onChangeText={(text) => setFormData({ ...formData, content: text })}
                multiline
                numberOfLines={4}
                className="bg-zenith-bg border border-zenith-border rounded-xl px-4 py-3 text-white font-inter"
              />
            </View>

            {/* Color Selector */}
            <View className="gap-2">
              <Text className="text-zenith-secondary text-xs font-inter">Cor</Text>
              <View className="flex-row gap-2 flex-wrap">
                {colors.map((color) => (
                  <TouchableOpacity
                    key={color}
                    onPress={() => setFormData({ ...formData, color })}
                    className={`w-12 h-12 rounded-lg border-2 ${
                      formData.color === color ? "border-white" : "border-zenith-border"
                    }`}
                    style={{ backgroundColor: color }}
                  />
                ))}
              </View>
            </View>

            {/* Buttons */}
            <View className="flex-row gap-3 mt-4">
              <TouchableOpacity
                onPress={() => setShowModal(false)}
                className="flex-1 rounded-xl py-3 border border-zenith-border items-center"
              >
                <Text className="text-white font-inter font-semibold">Cancelar</Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={handleAddNote}
                className="flex-1 rounded-xl py-3 bg-white items-center"
              >
                <Text className="text-zenith-bg font-inter font-semibold">Salvar</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </ScreenContainer>
  );
}
