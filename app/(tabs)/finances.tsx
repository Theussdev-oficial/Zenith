import React, { useState } from "react";
import { View, Text, ScrollView, TouchableOpacity, Modal, TextInput } from "react-native";
import { ScreenContainer } from "@/components/screen-container";
import { ArrowUp, ArrowDown } from "iconsax-react-native";

interface Transaction {
  id: number;
  title: string;
  amount: number;
  type: "income" | "expense";
  date: string;
}

const MOCK_TRANSACTIONS: Transaction[] = [
  { id: 1, title: "Salário", amount: 5000, type: "income", date: "12 Fev" },
  { id: 2, title: "Supermercado", amount: 250, type: "expense", date: "11 Fev" },
  { id: 3, title: "Freelance", amount: 800, type: "income", date: "10 Fev" },
];

export default function FinancesScreen() {
  const [transactions, setTransactions] = useState<Transaction[]>(MOCK_TRANSACTIONS);
  const [showModal, setShowModal] = useState(false);
  const [newTitle, setNewTitle] = useState("");
  const [newAmount, setNewAmount] = useState("");
  const [newType, setNewType] = useState<"income" | "expense">("expense");

  const handleAddTransaction = () => {
    if (!newTitle.trim() || !newAmount.trim()) return;
    setTransactions([...transactions, {
      id: Date.now(),
      title: newTitle,
      amount: parseFloat(newAmount),
      type: newType,
      date: new Date().toLocaleDateString("pt-BR", { day: "2-digit", month: "short" })
    }]);
    setNewTitle("");
    setNewAmount("");
    setShowModal(false);
  };

  const totalIncome = transactions.filter(t => t.type === "income").reduce((sum, t) => sum + t.amount, 0);
  const totalExpense = transactions.filter(t => t.type === "expense").reduce((sum, t) => sum + t.amount, 0);
  const balance = totalIncome - totalExpense;

  return (
    <ScreenContainer className="flex-1 bg-zenith-bg">
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ flexGrow: 1, paddingBottom: 120 }}>
        
        {/* Header */}
        <View className="px-6 pt-12 pb-8">
          <Text className="text-zenith-secondary uppercase tracking-widest text-xs font-inter mb-2">
            Finanças
          </Text>
          <Text className="text-white text-4xl font-archivo leading-tight">
            Controle seu{"\n"}dinheiro.
          </Text>
        </View>

        {/* Content */}
        <View className="px-6 gap-4">
          
          {/* Balance Card */}
          <View className="w-full bg-zenith-surface border border-zenith-border rounded-3xl p-6">
            <Text className="text-zenith-secondary uppercase tracking-widest text-xs mb-3">Saldo Total</Text>
            <Text className="text-white text-3xl font-mono font-bold mb-4">R$ {balance.toFixed(2)}</Text>
            
            <View className="flex-row gap-4">
              <View className="flex-1 bg-zenith-bg rounded-2xl p-4">
                <View className="flex-row items-center gap-2 mb-2">
                  <ArrowUp size={16} color="#4ADE80" />
                  <Text className="text-zenith-secondary text-xs">Receita</Text>
                </View>
                <Text className="text-white font-mono font-bold">R$ {totalIncome.toFixed(2)}</Text>
              </View>

              <View className="flex-1 bg-zenith-bg rounded-2xl p-4">
                <View className="flex-row items-center gap-2 mb-2">
                  <ArrowDown size={16} color="#FF4B4B" />
                  <Text className="text-zenith-secondary text-xs">Despesa</Text>
                </View>
                <Text className="text-white font-mono font-bold">R$ {totalExpense.toFixed(2)}</Text>
              </View>
            </View>
          </View>

          {/* Transactions */}
          <View className="gap-3">
            {transactions.map((transaction) => (
              <View key={transaction.id} className="bg-zenith-surface border border-zenith-border rounded-2xl p-4">
                <View className="flex-row items-center justify-between">
                  <View className="flex-row items-center gap-3 flex-1">
                    <View className={`w-10 h-10 rounded-full items-center justify-center ${transaction.type === "income" ? "bg-green-500/20" : "bg-red-500/20"}`}>
                      {transaction.type === "income" ? (
                        <ArrowUp size={20} color="#4ADE80" />
                      ) : (
                        <ArrowDown size={20} color="#FF4B4B" />
                      )}
                    </View>
                    <View className="flex-1">
                      <Text className="text-white font-inter font-semibold">{transaction.title}</Text>
                      <Text className="text-zenith-secondary text-xs mt-1">{transaction.date}</Text>
                    </View>
                  </View>
                  <Text className={`font-mono font-bold ${transaction.type === "income" ? "text-green-400" : "text-red-400"}`}>
                    {transaction.type === "income" ? "+" : "-"} R$ {transaction.amount.toFixed(2)}
                  </Text>
                </View>
              </View>
            ))}
          </View>

          {/* Add Button */}
          <TouchableOpacity
            onPress={() => setShowModal(true)}
            className="rounded-2xl py-4 items-center border border-zenith-border"
          >
            <Text className="text-white font-inter font-semibold">+ Nova Transação</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* Modal */}
      <Modal visible={showModal} transparent animationType="slide">
        <View className="flex-1 bg-black/50 justify-end">
          <View className="bg-zenith-surface rounded-t-3xl p-6 gap-4 border-t border-zenith-border">
            <View className="flex-row justify-between items-center mb-2">
              <Text className="text-2xl font-archivo text-white">Nova Transação</Text>
              <TouchableOpacity onPress={() => setShowModal(false)}>
                <Text className="text-2xl text-zenith-secondary">×</Text>
              </TouchableOpacity>
            </View>

            <TextInput
              placeholder="Descrição"
              placeholderTextColor="#888888"
              value={newTitle}
              onChangeText={setNewTitle}
              className="border border-zenith-border rounded-2xl px-4 py-3 text-white"
            />

            <TextInput
              placeholder="Valor"
              placeholderTextColor="#888888"
              value={newAmount}
              onChangeText={setNewAmount}
              keyboardType="decimal-pad"
              className="border border-zenith-border rounded-2xl px-4 py-3 text-white"
            />

            <View>
              <Text className="text-zenith-secondary uppercase tracking-widest text-xs mb-2">Tipo</Text>
              <View className="flex-row gap-2">
                {(["expense", "income"] as const).map((t) => (
                  <TouchableOpacity
                    key={t}
                    onPress={() => setNewType(t)}
                    className="flex-1 py-2 rounded-lg border"
                    style={{
                      borderColor: newType === t ? (t === "income" ? "#4ADE80" : "#FF4B4B") : "rgba(255, 255, 255, 0.08)",
                      backgroundColor: newType === t ? (t === "income" ? "#4ADE80" : "#FF4B4B") + "20" : "transparent",
                    }}
                  >
                    <Text className="text-xs font-inter font-semibold text-center text-white capitalize">{t === "income" ? "Receita" : "Despesa"}</Text>
                  </TouchableOpacity>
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
                onPress={handleAddTransaction}
                className="flex-1 rounded-2xl py-3 items-center"
                style={{ backgroundColor: "#E0E0E0" }}
              >
                <Text className="text-zenith-bg font-inter font-semibold">Criar</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </ScreenContainer>
  );
}
