import * as fs from "fs";
import * as path from "path";

const SCREENS_CONFIG = {
  tasks: {
    title: "Tarefas",
    icon: "list.bullet",
    fields: [
      { name: "title", label: "Título", type: "text", required: true },
      { name: "description", label: "Descrição", type: "textarea" },
      { name: "dueDate", label: "Data de Vencimento", type: "date" },
      { name: "priority", label: "Prioridade", type: "select", options: ["low", "medium", "high"] },
    ],
  },
  goals: {
    title: "Metas",
    icon: "target",
    fields: [
      { name: "title", label: "Título", type: "text", required: true },
      { name: "description", label: "Descrição", type: "textarea" },
      { name: "targetDate", label: "Data Alvo", type: "date" },
      { name: "category", label: "Categoria", type: "text" },
    ],
  },
  transactions: {
    title: "Transações",
    icon: "dollarsign",
    fields: [
      { name: "description", label: "Descrição", type: "text", required: true },
      { name: "amount", label: "Valor", type: "number", required: true },
      { name: "type", label: "Tipo", type: "select", options: ["income", "expense"] },
      { name: "category", label: "Categoria", type: "text" },
      { name: "date", label: "Data", type: "date" },
    ],
  },
  diary: {
    title: "Diário",
    icon: "book",
    fields: [
      { name: "title", label: "Título", type: "text", required: true },
      { name: "content", label: "Conteúdo", type: "textarea", required: true },
      { name: "mood", label: "Humor", type: "select", options: ["happy", "neutral", "sad"] },
      { name: "date", label: "Data", type: "date" },
    ],
  },
  notes: {
    title: "Notas",
    icon: "note",
    fields: [
      { name: "title", label: "Título", type: "text", required: true },
      { name: "content", label: "Conteúdo", type: "textarea", required: true },
      { name: "category", label: "Categoria", type: "text" },
    ],
  },
  memories: {
    title: "Memórias",
    icon: "heart",
    fields: [
      { name: "title", label: "Título", type: "text", required: true },
      { name: "description", label: "Descrição", type: "textarea", required: true },
      { name: "type", label: "Tipo", type: "select", options: ["filme", "música", "livro", "série", "jogo", "lugar", "pessoa", "momento", "outro"] },
      { name: "rating", label: "Avaliação", type: "number" },
      { name: "date", label: "Data", type: "date" },
    ],
  },
};

function generateScreen(screenName: string, config: any): string {
  const apiHook = `use${screenName.charAt(0).toUpperCase() + screenName.slice(1)}`;
  const formFields = config.fields.map((f: any) => `${f.name}: ""`).join(", ");

  return `import React, { useState } from "react";
import { View, Text, TouchableOpacity, FlatList, Modal, TextInput, ActivityIndicator } from "react-native";
import { ScreenContainer } from "@/components/screen-container";
import { ${apiHook} } from "@/hooks/use-api";
import { useColors } from "@/hooks/use-colors";
import { cn } from "@/lib/utils";

export default function ${screenName.charAt(0).toUpperCase() + screenName.slice(1)}Screen() {
  const colors = useColors();
  const { ${screenName}, isLoading, create, update, delete: deleteItem } = ${apiHook}();
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [formData, setFormData] = useState({ ${formFields} });

  const handleSave = async () => {
    try {
      if (editingId) {
        await update({ id: editingId, ...formData });
      } else {
        await create(formData);
      }
      setFormData({ ${formFields} });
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
      <View className="flex-row justify-between items-start mb-2">
        <View className="flex-1">
          <Text className="text-lg font-semibold text-foreground">{item.title || item.description}</Text>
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
    </View>
  );

  return (
    <ScreenContainer className="flex-1 bg-background">
      <View className="flex-1">
        <View className="px-4 pt-4 pb-3 border-b border-border">
          <View className="flex-row justify-between items-center">
            <Text className="text-2xl font-bold text-foreground">${config.title}</Text>
            <TouchableOpacity
              onPress={() => {
                setFormData({ ${formFields} });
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
        ) : ${screenName}.length === 0 ? (
          <View className="flex-1 justify-center items-center px-4">
            <Text className="text-lg text-muted text-center">Nenhum item criado</Text>
          </View>
        ) : (
          <FlatList
            data={${screenName}}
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
Object.entries(SCREENS_CONFIG).forEach(([screenName, config]) => {
  const screenPath = path.join(__dirname, `../app/(tabs)/${screenName}.tsx`);
  const screenContent = generateScreen(screenName, config);
  fs.writeFileSync(screenPath, screenContent);
  console.log(`✓ Generated ${screenName}.tsx`);
});

console.log("✓ All screens generated successfully!");
