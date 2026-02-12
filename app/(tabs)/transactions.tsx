import React, { useState } from "react";
import { View, Text, TouchableOpacity, Modal, TextInput, ScrollView } from "react-native";
import Animated, { FadeInDown, FadeInUp } from "react-native-reanimated";
import { ScreenContainer } from "@/components/screen-container";
import { Card } from "@/components/card";
import { Button } from "@/components/button";
import { useColors } from "@/hooks/use-colors";
import * as Haptics from "expo-haptics";

interface Transaction {
  id: number;
  title: string;
  amount: number;
  type: "income" | "expense";
  category: string;
  date: string;
}

const MOCK_TRANSACTIONS: Transaction[] = [
  { id: 1, title: "Salário", amount: 5000, type: "income", category: "Renda", date: "2026-02-01" },
  { id: 2, title: "Supermercado", amount: 250, type: "expense", category: "Alimentação", date: "2026-02-10" },
  { id: 3, title: "Netflix", amount: 50, type: "expense", category: "Entretenimento", date: "2026-02-05" },
];

export default function TransactionsScreen() {
  const colors = useColors();
  const [transactions, setTransactions] = useState<Transaction[]>(MOCK_TRANSACTIONS);
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [formData, setFormData] = useState({ title: "", amount: "", type: "expense" as "income" | "expense", category: "Outros", date: "" });

  const handleAddTransaction = () => {
    if (!formData.title.trim() || !formData.amount) return;

    if (editingId) {
      setTransactions(transactions.map(t => t.id === editingId ? { ...t, ...formData, amount: parseFloat(formData.amount) } : t));
    } else {
      setTransactions([...transactions, { id: Date.now(), ...formData, amount: parseFloat(formData.amount) }]);
    }

    setFormData({ title: "", amount: "", type: "expense", category: "Outros", date: "" });
    setEditingId(null);
    setShowModal(false);
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
  };

  const handleDeleteTransaction = (id: number) => {
    setTransactions(transactions.filter(t => t.id !== id));
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
  };

  const totalIncome = transactions.filter(t => t.type === "income").reduce((sum, t) => sum + t.amount, 0);
  const totalExpense = transactions.filter(t => t.type === "expense").reduce((sum, t) => sum + t.amount, 0);
  const balance = totalIncome - totalExpense;

  return (
    <ScreenContainer className="flex-1 bg-background">
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ flexGrow: 1 }}>
        {/* Header */}
        <Animated.View entering={FadeInDown.delay(100)} className="px-6 pt-6 pb-4">
          <View className="flex-row justify-between items-center mb-4">
            <View>
              <Text className="text-3xl font-bold text-foreground">Finanças</Text>
              <Text className="text-sm text-muted mt-1">Controle seus gastos</Text>
            </View>
            <Button size="sm" onPress={() => setShowModal(true)}>
              +
            </Button>
          </View>

          {/* Financial Summary */}
          <View className="gap-3">
            <Card className="gap-2">
              <Text className="text-sm font-semibold text-muted">Receitas</Text>
              <Text className="text-3xl font-bold text-success">R$ {totalIncome.toFixed(2)}</Text>
            </Card>
            <Card className="gap-2">
              <Text className="text-sm font-semibold text-muted">Despesas</Text>
              <Text className="text-3xl font-bold text-error">R$ {totalExpense.toFixed(2)}</Text>
            </Card>
            <Card className={`gap-2 ${balance >= 0 ? "bg-success/10" : "bg-error/10"}`}>
              <Text className="text-sm font-semibold text-muted">Saldo</Text>
              <Text className={`text-3xl font-bold ${balance >= 0 ? "text-success" : "text-error"}`}>
                R$ {balance.toFixed(2)}
              </Text>
            </Card>
          </View>
        </Animated.View>

        {/* Transactions List */}
        <View className="px-6 flex-1">
          {transactions.length === 0 ? (
            <Animated.View entering={FadeInUp} className="flex-1 justify-center items-center gap-4">
              <Text className="text-5xl">💰</Text>
              <Text className="text-lg font-semibold text-foreground">Nenhuma transação</Text>
              <Text className="text-sm text-muted text-center">Registre suas receitas e despesas</Text>
            </Animated.View>
          ) : (
            <View className="gap-3 pb-6">
              <Text className="text-sm font-semibold text-muted mt-4">HISTÓRICO</Text>
              {transactions.map((transaction, index) => (
                <Animated.View key={transaction.id} entering={FadeInUp.delay(index * 50)}>
                  <Card className="flex-row items-center justify-between">
                    <View className="flex-row items-center gap-3 flex-1">
                      <View className={`w-10 h-10 rounded-full items-center justify-center ${
                        transaction.type === "income" ? "bg-success/10" : "bg-error/10"
                      }`}>
                        <Text className="text-lg">{transaction.type === "income" ? "📈" : "📉"}</Text>
                      </View>
                      <View className="flex-1">
                        <Text className="font-semibold text-foreground">{transaction.title}</Text>
                        <Text className="text-xs text-muted mt-1">{transaction.category}</Text>
                      </View>
                    </View>

                    <View className="items-end gap-1">
                      <Text className={`font-bold text-lg ${transaction.type === "income" ? "text-success" : "text-error"}`}>
                        {transaction.type === "income" ? "+" : "-"} R$ {transaction.amount.toFixed(2)}
                      </Text>
                      <TouchableOpacity onPress={() => handleDeleteTransaction(transaction.id)}>
                        <Text className="text-lg">🗑️</Text>
                      </TouchableOpacity>
                    </View>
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
                {editingId ? "Editar" : "Nova"} Transação
              </Text>
              <TouchableOpacity onPress={() => setShowModal(false)}>
                <Text className="text-2xl text-muted">×</Text>
              </TouchableOpacity>
            </View>

            <View className="gap-3">
              <View>
                <Text className="text-sm font-semibold text-foreground mb-2">Tipo</Text>
                <View className="flex-row gap-2">
                  {(["income", "expense"] as const).map((type) => (
                    <TouchableOpacity
                      key={type}
                      onPress={() => setFormData({ ...formData, type })}
                      className={`flex-1 py-2 rounded-lg border ${
                        formData.type === type
                          ? type === "income" ? "bg-success border-success" : "bg-error border-error"
                          : "bg-surface border-border"
                      }`}
                    >
                      <Text className={`text-xs font-semibold text-center ${formData.type === type ? "text-background" : "text-foreground"}`}>
                        {type === "income" ? "Receita" : "Despesa"}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>

              <View>
                <Text className="text-sm font-semibold text-foreground mb-2">Descrição</Text>
                <TextInput
                  placeholder="Ex: Salário"
                  placeholderTextColor={colors.muted}
                  value={formData.title}
                  onChangeText={(text) => setFormData({ ...formData, title: text })}
                  className="border border-border rounded-lg px-4 py-3 text-foreground"
                />
              </View>

              <View>
                <Text className="text-sm font-semibold text-foreground mb-2">Valor (R$)</Text>
                <TextInput
                  placeholder="0.00"
                  placeholderTextColor={colors.muted}
                  value={formData.amount}
                  onChangeText={(text) => setFormData({ ...formData, amount: text })}
                  keyboardType="decimal-pad"
                  className="border border-border rounded-lg px-4 py-3 text-foreground"
                />
              </View>

              <View className="flex-row gap-3">
                <Button variant="outline" className="flex-1" onPress={() => setShowModal(false)}>
                  Cancelar
                </Button>
                <Button className="flex-1" onPress={handleAddTransaction}>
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
