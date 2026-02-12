import React, { useState } from "react";
import { View, Text, ScrollView, TouchableOpacity, TextInput, Modal } from "react-native";
import { ScreenContainer } from "@/components/screen-container";
import { Edit2, Trash, Add } from "iconsax-react-native";
import Animated, { FadeInDown } from "react-native-reanimated";

interface DiaryEntry {
  id: string;
  date: string;
  title: string;
  content: string;
  mood: string;
}

export default function DiaryScreen() {
  const [entries, setEntries] = useState<DiaryEntry[]>([
    {
      id: "1",
      date: "12 de Fev",
      title: "Dia produtivo",
      content: "Completei todos os hábitos e terminei as tarefas do dia.",
      mood: "😊",
    },
    {
      id: "2",
      date: "11 de Fev",
      title: "Reflexão",
      content: "Dia de aprendizados e crescimento pessoal.",
      mood: "🤔",
    },
  ]);

  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState({ title: "", content: "", mood: "😊" });

  const moods = ["😊", "😢", "😡", "😴", "🤔", "😍", "🤩"];

  const handleAddEntry = () => {
    if (!formData.title || !formData.content) return;

    if (editingId) {
      setEntries(entries.map(e => e.id === editingId ? { ...e, ...formData } : e));
      setEditingId(null);
    } else {
      const newEntry: DiaryEntry = {
        id: Date.now().toString(),
        date: new Date().toLocaleDateString("pt-BR"),
        ...formData,
      };
      setEntries([newEntry, ...entries]);
    }

    setFormData({ title: "", content: "", mood: "😊" });
    setShowModal(false);
  };

  const handleEdit = (entry: DiaryEntry) => {
    setFormData({ title: entry.title, content: entry.content, mood: entry.mood });
    setEditingId(entry.id);
    setShowModal(true);
  };

  const handleDelete = (id: string) => {
    setEntries(entries.filter(e => e.id !== id));
  };

  return (
    <ScreenContainer className="flex-1 bg-zenith-bg">
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ flexGrow: 1, paddingBottom: 120 }}>
        <Animated.View entering={FadeInDown.delay(100)} className="px-6 pt-12 pb-8">
          <Text className="text-zenith-secondary uppercase tracking-widest text-xs font-inter mb-2">Diário</Text>
          <Text className="text-white text-4xl font-archivo leading-tight">Registre seus{"\n"}momentos.</Text>
        </Animated.View>

        <View className="px-6 gap-4">
          {/* Add Button */}
          <TouchableOpacity
            onPress={() => {
              setEditingId(null);
              setFormData({ title: "", content: "", mood: "😊" });
              setShowModal(true);
            }}
            className="rounded-2xl py-4 items-center border border-zenith-border flex-row justify-center gap-2"
          >
            <Add size={20} color="#E0E0E0" />
            <Text className="text-white font-inter font-semibold">Nova Entrada</Text>
          </TouchableOpacity>

          {/* Entries List */}
          {entries.map((entry) => (
            <Animated.View
              key={entry.id}
              entering={FadeInDown.delay(200)}
              className="bg-zenith-surface rounded-2xl p-4 border border-zenith-border"
            >
              <View className="flex-row justify-between items-start mb-2">
                <View className="flex-1">
                  <Text className="text-zenith-secondary text-xs font-inter mb-1">{entry.date}</Text>
                  <Text className="text-white text-lg font-archivo font-bold">{entry.title}</Text>
                </View>
                <Text className="text-2xl">{entry.mood}</Text>
              </View>

              <Text className="text-zenith-secondary text-sm font-inter mb-4 leading-relaxed">{entry.content}</Text>

              <View className="flex-row gap-2">
                <TouchableOpacity
                  onPress={() => handleEdit(entry)}
                  className="flex-1 rounded-lg py-2 items-center border border-zenith-border"
                >
                  <Edit2 size={16} color="#888888" />
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={() => handleDelete(entry.id)}
                  className="flex-1 rounded-lg py-2 items-center border border-red-500/20 bg-red-500/10"
                >
                  <Trash size={16} color="#EF4444" />
                </TouchableOpacity>
              </View>
            </Animated.View>
          ))}
        </View>
      </ScrollView>

      {/* Modal */}
      <Modal visible={showModal} animationType="slide" transparent>
        <View className="flex-1 bg-black/50 justify-end">
          <View className="bg-zenith-surface rounded-t-3xl p-6 gap-4">
            <Text className="text-white text-2xl font-archivo font-bold">
              {editingId ? "Editar Entrada" : "Nova Entrada"}
            </Text>

            {/* Title Input */}
            <View className="gap-2">
              <Text className="text-zenith-secondary text-xs font-inter">Título</Text>
              <TextInput
                placeholder="Título da entrada"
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
                placeholder="O que você está sentindo?"
                placeholderTextColor="#888888"
                value={formData.content}
                onChangeText={(text) => setFormData({ ...formData, content: text })}
                multiline
                numberOfLines={4}
                className="bg-zenith-bg border border-zenith-border rounded-xl px-4 py-3 text-white font-inter"
              />
            </View>

            {/* Mood Selector */}
            <View className="gap-2">
              <Text className="text-zenith-secondary text-xs font-inter">Como você está?</Text>
              <View className="flex-row gap-2 flex-wrap">
                {moods.map((mood) => (
                  <TouchableOpacity
                    key={mood}
                    onPress={() => setFormData({ ...formData, mood })}
                    className={`w-12 h-12 rounded-lg items-center justify-center border-2 ${
                      formData.mood === mood ? "border-white" : "border-zenith-border"
                    }`}
                  >
                    <Text className="text-2xl">{mood}</Text>
                  </TouchableOpacity>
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
                onPress={handleAddEntry}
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
