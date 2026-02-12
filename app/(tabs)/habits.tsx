import React, { useState } from "react";
import { View, Text, TouchableOpacity, ScrollView, FlatList, Modal, TextInput, ActivityIndicator } from "react-native";
import { ScreenContainer } from "@/components/screen-container";
import { useHabits } from "@/hooks/use-api";
import { useColors } from "@/hooks/use-colors";
import { cn } from "@/lib/utils";

export default function HabitsScreen() {
  const colors = useColors();
  const { habits, isLoading, create, update, delete: deleteHabit, log } = useHabits();
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [formData, setFormData] = useState({ name: "", description: "", frequency: "daily" as "daily" | "weekly" | "monthly" });

  const handleSave = async () => {
    if (!formData.name.trim()) return;

    try {
      if (editingId) {
        await update({ id: editingId, ...formData });
      } else {
        await create(formData);
      }
      setFormData({ name: "", description: "", frequency: "daily" });
      setEditingId(null);
      setShowModal(false);
    } catch (error) {
      console.error("Error saving habit:", error);
    }
  };

  const handleEdit = (habit: any) => {
      setFormData({ name: habit.name, description: habit.description || "", frequency: (habit.frequency || "daily") as "daily" | "weekly" | "monthly" });
    setEditingId(habit.id);
    setShowModal(true);
  };

  const handleDelete = async (id: number) => {
    try {
      await deleteHabit({ id });
    } catch (error) {
      console.error("Error deleting habit:", error);
    }
  };

  const handleLogCompletion = async (habitId: number) => {
    try {
      await log({ habitId, date: new Date().toISOString().split("T")[0], completed: true });
    } catch (error) {
      console.error("Error logging completion:", error);
    }
  };

  const renderHabit = ({ item }: { item: any }) => (
    <View className="bg-surface rounded-lg p-4 mb-3 border border-border">
      <View className="flex-row justify-between items-start mb-2">
        <View className="flex-1">
          <Text className="text-lg font-semibold text-foreground">{item.name}</Text>
          {item.description && <Text className="text-sm text-muted mt-1">{item.description}</Text>}
        </View>
        <View className="flex-row gap-2">
          <TouchableOpacity onPress={() => handleEdit(item)} className="p-2">
            <Text className="text-primary text-sm font-semibold">Editar</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => handleDelete(item.id)} className="p-2">
            <Text className="text-error text-sm font-semibold">Deletar</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View className="flex-row gap-2 items-center mt-3">
        <Text className="text-xs text-muted">{item.frequency}</Text>
        <TouchableOpacity
          onPress={() => handleLogCompletion(item.id)}
          className="ml-auto px-3 py-1 bg-primary rounded-full"
        >
          <Text className="text-xs font-semibold text-background">Concluir</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <ScreenContainer className="flex-1 bg-background">
      <View className="flex-1">
        {/* Header */}
        <View className="px-4 pt-4 pb-3 border-b border-border">
          <View className="flex-row justify-between items-center">
            <Text className="text-2xl font-bold text-foreground">Hábitos</Text>
            <TouchableOpacity
              onPress={() => {
                setFormData({ name: "", description: "", frequency: "daily" as "daily" | "weekly" | "monthly" });
                setEditingId(null);
                setShowModal(true);
              }}
              className="px-4 py-2 bg-primary rounded-lg"
            >
              <Text className="text-sm font-semibold text-background">+ Novo</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Content */}
        {isLoading ? (
          <View className="flex-1 justify-center items-center">
            <ActivityIndicator size="large" color={colors.primary} />
          </View>
        ) : habits.length === 0 ? (
          <View className="flex-1 justify-center items-center px-4">
            <Text className="text-lg text-muted text-center">Nenhum hábito criado ainda</Text>
            <Text className="text-sm text-muted text-center mt-2">Comece criando seu primeiro hábito</Text>
          </View>
        ) : (
          <FlatList
            data={habits}
            renderItem={renderHabit}
            keyExtractor={(item) => item.id.toString()}
            contentContainerStyle={{ padding: 16 }}
            scrollEnabled={true}
          />
        )}
      </View>

      {/* Modal */}
      <Modal visible={showModal} transparent animationType="slide">
        <View className="flex-1 bg-black/50 justify-end">
          <View className="bg-background rounded-t-2xl p-6 gap-4">
            <View className="flex-row justify-between items-center mb-4">
              <Text className="text-xl font-bold text-foreground">
                {editingId ? "Editar Hábito" : "Novo Hábito"}
              </Text>
              <TouchableOpacity onPress={() => setShowModal(false)}>
                <Text className="text-2xl text-muted">×</Text>
              </TouchableOpacity>
            </View>

            <View>
              <Text className="text-sm font-semibold text-foreground mb-2">Nome</Text>
              <TextInput
                className="bg-surface border border-border rounded-lg px-4 py-3 text-foreground"
                placeholder="Ex: Meditação"
                placeholderTextColor={colors.muted}
                value={formData.name}
                onChangeText={(text) => setFormData({ ...formData, name: text })}
              />
            </View>

            <View>
              <Text className="text-sm font-semibold text-foreground mb-2">Descrição</Text>
              <TextInput
                className="bg-surface border border-border rounded-lg px-4 py-3 text-foreground"
                placeholder="Ex: 10 minutos de meditação"
                placeholderTextColor={colors.muted}
                value={formData.description}
                onChangeText={(text) => setFormData({ ...formData, description: text })}
                multiline
              />
            </View>

            <View>
              <Text className="text-sm font-semibold text-foreground mb-2">Frequência</Text>
              <View className="flex-row gap-2">
                {["daily", "weekly", "monthly"].map((freq) => (
                  <TouchableOpacity
                    key={freq}
                    onPress={() => setFormData({ ...formData, frequency: freq as "daily" | "weekly" | "monthly" })}
                    className={cn(
                      "flex-1 py-2 rounded-lg border",
                      formData.frequency === freq
                        ? "bg-primary border-primary"
                        : "bg-surface border-border"
                    )}
                  >
                    <Text
                      className={cn(
                        "text-center text-sm font-semibold",
                        formData.frequency === freq ? "text-background" : "text-foreground"
                      )}
                    >
                      {freq === "daily" ? "Diário" : freq === "weekly" ? "Semanal" : "Mensal"}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            <View className="flex-row gap-3 mt-4">
              <TouchableOpacity
                onPress={() => setShowModal(false)}
                className="flex-1 py-3 bg-surface rounded-lg border border-border"
              >
                <Text className="text-center font-semibold text-foreground">Cancelar</Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={handleSave}
                className="flex-1 py-3 bg-primary rounded-lg"
              >
                <Text className="text-center font-semibold text-background">
                  {editingId ? "Atualizar" : "Criar"}
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </ScreenContainer>
  );
}
