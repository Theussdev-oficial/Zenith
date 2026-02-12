import React, { useState } from "react";
import { View, Text, ScrollView, TouchableOpacity, Modal, TextInput } from "react-native";
import { ScreenContainer } from "@/components/screen-container";
import { Trash, Edit2, Add } from "iconsax-react-native";

interface Budget {
  id: number;
  category: string;
  limit: number;
  spent: number;
  color: string;
}

const MOCK_BUDGETS: Budget[] = [
  { id: 1, category: "Alimentação", limit: 500, spent: 350, color: "#FF6B6B" },
  { id: 2, category: "Transporte", limit: 200, spent: 150, color: "#4ECDC4" },
  { id: 3, category: "Lazer", limit: 300, spent: 180, color: "#FFE66D" },
  { id: 4, category: "Saúde", limit: 400, spent: 200, color: "#95E1D3" },
];

export default function BudgetsScreen() {
  const [budgets, setBudgets] = useState<Budget[]>(MOCK_BUDGETS);
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [formData, setFormData] = useState({ category: "", limit: "", color: "#FF6B6B" });

  const handleAddBudget = () => {
    if (!formData.category.trim() || !formData.limit.trim()) return;
    
    if (editingId) {
      setBudgets(budgets.map(b => b.id === editingId ? { ...b, category: formData.category, limit: parseFloat(formData.limit), color: formData.color } : b));
    } else {
      setBudgets([...budgets, {
        id: Date.now(),
        category: formData.category,
        limit: parseFloat(formData.limit),
        spent: 0,
        color: formData.color
      }]);
    }
    
    setFormData({ category: "", limit: "", color: "#FF6B6B" });
    setEditingId(null);
    setShowModal(false);
  };

  const handleDeleteBudget = (id: number) => {
    setBudgets(budgets.filter(b => b.id !== id));
  };

  const handleEditBudget = (budget: Budget) => {
    setFormData({ category: budget.category, limit: budget.limit.toString(), color: budget.color });
    setEditingId(budget.id);
    setShowModal(true);
  };

  const totalLimit = budgets.reduce((sum, b) => sum + b.limit, 0);
  const totalSpent = budgets.reduce((sum, b) => sum + b.spent, 0);
  const percentageUsed = totalLimit > 0 ? Math.round((totalSpent / totalLimit) * 100) : 0;

  const colors = ["#FF6B6B", "#4ECDC4", "#FFE66D", "#95E1D3", "#A8E6CF", "#FFD3B6", "#FFAAA5", "#FF8B94"];

  return (
    <ScreenContainer className="flex-1 bg-zenith-bg">
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ flexGrow: 1, paddingBottom: 120 }}>
        
        <View className="px-6 pt-12 pb-8">
          <Text className="text-zenith-secondary uppercase tracking-widest text-xs font-inter mb-2">Orçamentos</Text>
          <Text className="text-white text-4xl font-archivo leading-tight">Planeje seu{"\n"}orçamento.</Text>
        </View>

        <View className="px-6 gap-4">
          
          <View className="w-full bg-zenith-surface border border-zenith-border rounded-3xl p-6">
            <Text className="text-zenith-secondary uppercase tracking-widest text-xs mb-3">Orçamento Total</Text>
            <View className="flex-row items-baseline gap-2 mb-4">
              <Text className="text-white text-3xl font-mono font-bold">R$ {totalSpent.toFixed(2)}</Text>
              <Text className="text-zenith-secondary text-sm">/ R$ {totalLimit.toFixed(2)}</Text>
            </View>
            
            <View className="w-full h-2 bg-zenith-border rounded-full overflow-hidden mb-3">
              <View 
                style={{ width: `${Math.min(percentageUsed, 100)}%`, backgroundColor: percentageUsed > 100 ? "#FF4B4B" : "#E0E0E0" }}
                className="h-full"
              />
            </View>
            
            <Text className={`text-xs font-inter font-semibold ${percentageUsed > 100 ? "text-red-400" : "text-zenith-secondary"}`}>
              {percentageUsed}% utilizado
            </Text>
          </View>

          <View className="gap-3">
            {budgets.map((budget) => {
              const percentage = budget.limit > 0 ? Math.round((budget.spent / budget.limit) * 100) : 0;
              const isOverBudget = percentage > 100;
              
              return (
                <View key={budget.id} className="bg-zenith-surface border border-zenith-border rounded-2xl p-4">
                  <View className="flex-row items-center justify-between mb-3">
                    <View className="flex-row items-center gap-3 flex-1">
                      <View 
                        className="w-4 h-4 rounded-full"
                        style={{ backgroundColor: budget.color }}
                      />
                      <View className="flex-1">
                        <Text className="text-white font-inter font-semibold">{budget.category}</Text>
                        <Text className="text-zenith-secondary text-xs mt-1">
                          R$ {budget.spent.toFixed(2)} / R$ {budget.limit.toFixed(2)}
                        </Text>
                      </View>
                    </View>
                    
                    <View className="flex-row gap-2">
                      <TouchableOpacity onPress={() => handleEditBudget(budget)} className="p-2">
                        <Edit2 size={18} color="#888888" />
                      </TouchableOpacity>
                      <TouchableOpacity onPress={() => handleDeleteBudget(budget.id)} className="p-2">
                        <Trash size={18} color="#FF4B4B" />
                      </TouchableOpacity>
                    </View>
                  </View>

                  <View className="w-full h-1.5 bg-zenith-border rounded-full overflow-hidden">
                    <View 
                      style={{ 
                        width: `${Math.min(percentage, 100)}%`,
                        backgroundColor: isOverBudget ? "#FF4B4B" : budget.color
                      }}
                      className="h-full"
                    />
                  </View>

                  <View className="flex-row justify-between items-center mt-2">
                    <Text className={`text-xs font-inter font-semibold ${isOverBudget ? "text-red-400" : "text-zenith-secondary"}`}>
                      {percentage}% utilizado
                    </Text>
                    {isOverBudget && (
                      <Text className="text-xs font-inter font-semibold text-red-400">
                        Ultrapassado em R$ {(budget.spent - budget.limit).toFixed(2)}
                      </Text>
                    )}
                  </View>
                </View>
              );
            })}
          </View>

          <TouchableOpacity
            onPress={() => {
              setFormData({ category: "", limit: "", color: "#FF6B6B" });
              setEditingId(null);
              setShowModal(true);
            }}
            className="rounded-2xl py-4 items-center border border-zenith-border flex-row gap-2 justify-center"
          >
            <Add size={20} color="#E0E0E0" />
            <Text className="text-white font-inter font-semibold">Novo Orçamento</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      <Modal visible={showModal} transparent animationType="slide">
        <View className="flex-1 bg-black/50 justify-end">
          <View className="bg-zenith-surface rounded-t-3xl p-6 gap-4 border-t border-zenith-border">
            <View className="flex-row justify-between items-center mb-2">
              <Text className="text-2xl font-archivo text-white">
                {editingId ? "Editar Orçamento" : "Novo Orçamento"}
              </Text>
              <TouchableOpacity onPress={() => setShowModal(false)}>
                <Text className="text-2xl text-zenith-secondary">×</Text>
              </TouchableOpacity>
            </View>

            <TextInput
              placeholder="Categoria"
              placeholderTextColor="#888888"
              value={formData.category}
              onChangeText={(text) => setFormData({ ...formData, category: text })}
              className="border border-zenith-border rounded-2xl px-4 py-3 text-white"
            />

            <TextInput
              placeholder="Limite (R$)"
              placeholderTextColor="#888888"
              value={formData.limit}
              onChangeText={(text) => setFormData({ ...formData, limit: text })}
              keyboardType="decimal-pad"
              className="border border-zenith-border rounded-2xl px-4 py-3 text-white"
            />

            <View>
              <Text className="text-zenith-secondary uppercase tracking-widest text-xs mb-2">Cor</Text>
              <View className="flex-row flex-wrap gap-2">
                {colors.map((color) => (
                  <TouchableOpacity
                    key={color}
                    onPress={() => setFormData({ ...formData, color })}
                    className="w-12 h-12 rounded-full border-2"
                    style={{
                      backgroundColor: color,
                      borderColor: formData.color === color ? "#E0E0E0" : "transparent"
                    }}
                  />
                ))}
              </View>
            </View>

            <View className="flex-row gap-3">
              <TouchableOpacity
                onPress={() => setShowModal(false)}
                className="flex-1 border border-zenith-border rounded-2xl py-3 items-center"
              >
                <Text className="text-white font-inter font-semibold">Cancelar</Text>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={handleAddBudget}
                className="flex-1 rounded-2xl py-3 items-center"
                style={{ backgroundColor: "#E0E0E0" }}
              >
                <Text className="text-zenith-bg font-inter font-semibold">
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
