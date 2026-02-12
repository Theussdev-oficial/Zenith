const fs = require("fs");
const path = require("path");

const SCREENS = ["tasks", "goals", "transactions", "diary", "notes", "memories"];
const SCREEN_TITLES = {
  tasks: "Tarefas",
  goals: "Metas",
  transactions: "Transações",
  diary: "Diário",
  notes: "Notas",
  memories: "Memórias",
};

const DEFAULT_FORMS = {
  tasks: `{ title: "", priority: "medium" as "low" | "medium" | "high", status: "pending" as "completed" | "pending" | "in_progress", description: "", dueDate: "", category: "" }`,
  goals: `{ title: "", description: "", targetDate: "", category: "" }`,
  transactions: `{ type: "expense" as "income" | "expense", amount: "", category: "", description: "", date: "", paymentMethod: "cash" as "cash" | "card" | "transfer" | "other" }`,
  diary: `{ title: "", content: "", mood: "neutral", date: "" }`,
  notes: `{ title: "", content: "", category: "" }`,
  memories: `{ title: "", description: "", type: "outro", rating: 5, date: "" }`,
};

function generateScreen(screenName) {
  const title = SCREEN_TITLES[screenName];
  const hookName = `use${screenName.charAt(0).toUpperCase() + screenName.slice(1)}`;
  const varName = screenName;
  const defaultForm = DEFAULT_FORMS[screenName];

  return `import React, { useState } from "react";
import { View, Text, TouchableOpacity, FlatList, Modal, TextInput, ActivityIndicator } from "react-native";
import { ScreenContainer } from "@/components/screen-container";
import { ${hookName} } from "@/hooks/use-api";
import { useColors } from "@/hooks/use-colors";

export default function ${screenName.charAt(0).toUpperCase() + screenName.slice(1)}Screen() {
  const colors = useColors();
  const { ${varName}, isLoading, create, update, delete: deleteItem } = ${hookName}();
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [formData, setFormData] = useState(${defaultForm});

  const handleSave = async () => {
    try {
      if (editingId) {
        await update({ id: editingId, ...formData });
      } else {
        await create(formData);
      }
      setFormData(${defaultForm});
      setEditingId(null);
      setShowModal(false);
    } catch (error) {
      console.error("Error saving:", error);
    }
  };

  const handleEdit = (item: any) => {
    setFormData(item);
    setEditingId(item.id);
    setShowModal(true);
  };

  const handleDelete = async (id: number) => {
    try {
      await deleteItem({ id });
    } catch (error) {
      console.error("Error deleting:", error);
    }
  };

  const renderItem = ({ item }: { item: any }) => (
    <View className="bg-surface rounded-lg p-4 mb-3 border border-border">
      <View className="flex-row justify-between items-start">
        <View className="flex-1">
          <Text className="text-lg font-semibold text-foreground">{item.title || item.description}</Text>
        </View>
        <View className="flex-row gap-2">
          <TouchableOpacity onPress={() => handleEdit(item)}>
            <Text className="text-primary text-sm font-semibold">Editar</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => handleDelete(item.id)}>
            <Text className="text-error text-sm font-semibold">Deletar</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );

  return (
    <ScreenContainer className="flex-1 bg-background">
      <View className="flex-1">
        <View className="px-4 pt-4 pb-3 border-b border-border">
          <View className="flex-row justify-between items-center">
            <Text className="text-2xl font-bold text-foreground">${title}</Text>
            <TouchableOpacity
              onPress={() => {
                setFormData(${defaultForm});
                setEditingId(null);
                setShowModal(true);
              }}
              className="px-4 py-2 bg-primary rounded-lg"
            >
              <Text className="text-sm font-semibold text-background">+ Novo</Text>
            </TouchableOpacity>
          </View>
        </View>

        {isLoading ? (
          <View className="flex-1 justify-center items-center">
            <ActivityIndicator size="large" color={colors.primary} />
          </View>
        ) : ${varName}.length === 0 ? (
          <View className="flex-1 justify-center items-center px-4">
            <Text className="text-lg text-muted text-center">Nenhum item criado</Text>
          </View>
        ) : (
          <FlatList
            data={${varName}}
            renderItem={renderItem}
            keyExtractor={(item) => item.id.toString()}
            contentContainerStyle={{ padding: 16 }}
          />
        )}
      </View>

      <Modal visible={showModal} transparent animationType="slide">
        <View className="flex-1 bg-black/50 justify-end">
          <View className="bg-background rounded-t-2xl p-6 gap-4">
            <View className="flex-row justify-between items-center mb-4">
              <Text className="text-xl font-bold text-foreground">
                {editingId ? "Editar" : "Novo"}
              </Text>
              <TouchableOpacity onPress={() => setShowModal(false)}>
                <Text className="text-2xl text-muted">×</Text>
              </TouchableOpacity>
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
`;
}

// Generate all screens
SCREENS.forEach((screenName) => {
  const screenPath = path.join(__dirname, `../app/(tabs)/${screenName}.tsx`);
  const screenContent = generateScreen(screenName);
  fs.writeFileSync(screenPath, screenContent);
  console.log(`✓ Generated ${screenName}.tsx`);
});

console.log("✓ All screens generated successfully!");
