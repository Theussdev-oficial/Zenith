import React, { useState } from "react";
import { View, Text, ScrollView, TouchableOpacity, TextInput, Modal } from "react-native";
import { ScreenContainer } from "@/components/screen-container";
import { Edit2, Trash, Add, Star } from "iconsax-react-native";
import Animated, { FadeInDown } from "react-native-reanimated";

interface Memory {
  id: string;
  title: string;
  description: string;
  date: string;
  category: string;
  isFavorite: boolean;
}

export default function MemoriesScreen() {
  const [memories, setMemories] = useState<Memory[]>([
    {
      id: "1",
      title: "Viagem ao Japão",
      description: "Melhor viagem da minha vida, conheci pessoas incríveis",
      date: "15 de Jan",
      category: "Viagem",
      isFavorite: true,
    },
    {
      id: "2",
      title: "Promoção no trabalho",
      description: "Consegui a promoção que tanto queria!",
      date: "10 de Jan",
      category: "Trabalho",
      isFavorite: true,
    },
  ]);

  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category: "Pessoal",
  });

  const categories = ["Pessoal", "Viagem", "Trabalho", "Família", "Amigos"];

  const handleAddMemory = () => {
    if (!formData.title || !formData.description) return;

    if (editingId) {
      setMemories(
        memories.map((m) =>
          m.id === editingId
            ? { ...m, title: formData.title, description: formData.description, category: formData.category }
            : m
        )
      );
      setEditingId(null);
    } else {
      const newMemory: Memory = {
        id: Date.now().toString(),
        title: formData.title,
        description: formData.description,
        date: new Date().toLocaleDateString("pt-BR"),
        category: formData.category,
        isFavorite: false,
      };
      setMemories([newMemory, ...memories]);
    }

    setFormData({ title: "", description: "", category: "Pessoal" });
    setShowModal(false);
  };

  const handleEdit = (memory: Memory) => {
    setFormData({
      title: memory.title,
      description: memory.description,
      category: memory.category,
    });
    setEditingId(memory.id);
    setShowModal(true);
  };

  const handleDelete = (id: string) => {
    setMemories(memories.filter((m) => m.id !== id));
  };

  const handleToggleFavorite = (id: string) => {
    setMemories(
      memories.map((m) =>
        m.id === id ? { ...m, isFavorite: !m.isFavorite } : m
      )
    );
  };

  const favoriteMemories = memories.filter((m) => m.isFavorite);

  return (
    <ScreenContainer className="flex-1 bg-zenith-bg">
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ flexGrow: 1, paddingBottom: 120 }}>
        <Animated.View entering={FadeInDown.delay(100)} className="px-6 pt-12 pb-8">
          <Text className="text-zenith-secondary uppercase tracking-widest text-xs font-inter mb-2">Memórias</Text>
          <Text className="text-white text-4xl font-archivo leading-tight">Guarde seus{"\n"}momentos.</Text>
        </Animated.View>

        <View className="px-6 gap-4">
          {/* Add Button */}
          <TouchableOpacity
            onPress={() => {
              setEditingId(null);
              setFormData({ title: "", description: "", category: "Pessoal" });
              setShowModal(true);
            }}
            className="rounded-2xl py-4 items-center border border-zenith-border flex-row justify-center gap-2"
          >
            <Add size={20} color="#E0E0E0" />
            <Text className="text-white font-inter font-semibold">Nova Memória</Text>
          </TouchableOpacity>

          {/* Favorites Section */}
          {favoriteMemories.length > 0 && (
            <View className="gap-3 mt-4">
              <Text className="text-zenith-secondary text-xs font-inter uppercase tracking-widest">Favoritas</Text>
              {favoriteMemories.map((memory) => (
                <Animated.View
                  key={memory.id}
                  entering={FadeInDown.delay(200)}
                  className="bg-zenith-surface rounded-2xl p-4 border border-zenith-border"
                >
                  <View className="flex-row justify-between items-start mb-2">
                    <View className="flex-1">
                      <Text className="text-white text-lg font-archivo font-bold">{memory.title}</Text>
                      <Text className="text-zenith-secondary text-xs font-inter mt-1">{memory.date}</Text>
                    </View>
                    <TouchableOpacity onPress={() => handleToggleFavorite(memory.id)}>
                      <Star size={20} color="#FFE66D" fill="#FFE66D" />
                    </TouchableOpacity>
                  </View>

                  <Text className="text-zenith-secondary text-sm font-inter mb-3 leading-relaxed">
                    {memory.description}
                  </Text>

                  <View className="flex-row gap-2 items-center mb-3">
                    <View className="bg-zenith-bg rounded-full px-3 py-1">
                      <Text className="text-zenith-secondary text-xs font-inter">{memory.category}</Text>
                    </View>
                  </View>

                  <View className="flex-row gap-2">
                    <TouchableOpacity
                      onPress={() => handleEdit(memory)}
                      className="flex-1 rounded-lg py-2 items-center border border-zenith-border"
                    >
                      <Edit2 size={16} color="#888888" />
                    </TouchableOpacity>
                    <TouchableOpacity
                      onPress={() => handleDelete(memory.id)}
                      className="flex-1 rounded-lg py-2 items-center border border-red-500/20 bg-red-500/10"
                    >
                      <Trash size={16} color="#EF4444" />
                    </TouchableOpacity>
                  </View>
                </Animated.View>
              ))}
            </View>
          )}

          {/* All Memories Section */}
          <View className="gap-3 mt-4">
            <Text className="text-zenith-secondary text-xs font-inter uppercase tracking-widest">Todas as Memórias</Text>
            {memories.map((memory) => (
              <Animated.View
                key={memory.id}
                entering={FadeInDown.delay(300)}
                className="bg-zenith-surface rounded-2xl p-4 border border-zenith-border"
              >
                <View className="flex-row justify-between items-start mb-2">
                  <View className="flex-1">
                    <Text className="text-white text-lg font-archivo font-bold">{memory.title}</Text>
                    <Text className="text-zenith-secondary text-xs font-inter mt-1">{memory.date}</Text>
                  </View>
                  <TouchableOpacity onPress={() => handleToggleFavorite(memory.id)}>
                    <Star
                      size={20}
                      color={memory.isFavorite ? "#FFE66D" : "#888888"}
                      fill={memory.isFavorite ? "#FFE66D" : "none"}
                    />
                  </TouchableOpacity>
                </View>

                <Text className="text-zenith-secondary text-sm font-inter mb-3 leading-relaxed">
                  {memory.description}
                </Text>

                <View className="flex-row gap-2 items-center mb-3">
                  <View className="bg-zenith-bg rounded-full px-3 py-1">
                    <Text className="text-zenith-secondary text-xs font-inter">{memory.category}</Text>
                  </View>
                </View>

                <View className="flex-row gap-2">
                  <TouchableOpacity
                    onPress={() => handleEdit(memory)}
                    className="flex-1 rounded-lg py-2 items-center border border-zenith-border"
                  >
                    <Edit2 size={16} color="#888888" />
                  </TouchableOpacity>
                  <TouchableOpacity
                    onPress={() => handleDelete(memory.id)}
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
              {editingId ? "Editar Memória" : "Nova Memória"}
            </Text>

            {/* Title Input */}
            <View className="gap-2">
              <Text className="text-zenith-secondary text-xs font-inter">Título</Text>
              <TextInput
                placeholder="Título da memória"
                placeholderTextColor="#888888"
                value={formData.title}
                onChangeText={(text) => setFormData({ ...formData, title: text })}
                className="bg-zenith-bg border border-zenith-border rounded-xl px-4 py-3 text-white font-inter"
              />
            </View>

            {/* Description Input */}
            <View className="gap-2">
              <Text className="text-zenith-secondary text-xs font-inter">Descrição</Text>
              <TextInput
                placeholder="Descreva sua memória..."
                placeholderTextColor="#888888"
                value={formData.description}
                onChangeText={(text) => setFormData({ ...formData, description: text })}
                multiline
                numberOfLines={4}
                className="bg-zenith-bg border border-zenith-border rounded-xl px-4 py-3 text-white font-inter"
              />
            </View>

            {/* Category Selector */}
            <View className="gap-2">
              <Text className="text-zenith-secondary text-xs font-inter">Categoria</Text>
              <View className="flex-row gap-2 flex-wrap">
                {categories.map((cat) => (
                  <TouchableOpacity
                    key={cat}
                    onPress={() => setFormData({ ...formData, category: cat })}
                    className={`px-4 py-2 rounded-lg border-2 ${
                      formData.category === cat
                        ? "border-white bg-white"
                        : "border-zenith-border bg-zenith-bg"
                    }`}
                  >
                    <Text
                      className={`font-inter text-sm ${
                        formData.category === cat ? "text-zenith-bg font-bold" : "text-white"
                      }`}
                    >
                      {cat}
                    </Text>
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
                onPress={handleAddMemory}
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
