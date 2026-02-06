import { Text, View, TouchableOpacity, ScrollView } from "react-native";
import { ScreenContainer } from "@/components/screen-container";
import { useColors } from "@/hooks/use-colors";
import { useTransactions } from "@/hooks/use-transactions";
import { AddTransactionModal } from "@/components/add-transaction-modal";
import { useState } from "react";
import { useFocusEffect } from "@react-navigation/native";
import { useCallback } from "react";

export default function FinancesScreen() {
  const colors = useColors();
  const { transactions, addTransaction, deleteTransaction } = useTransactions();
  const [modalVisible, setModalVisible] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);

  useFocusEffect(
    useCallback(() => {
      setRefreshKey((k) => k + 1);
    }, [])
  );

  const handleAddTransaction = (
    description: string,
    amount: number,
    type: string,
    category: string,
    date: string
  ) => {
    addTransaction({
      description,
      amount,
      type: type as "income" | "expense",
      category,
      date,
    });
    setRefreshKey((k) => k + 1);
  };

  const totalIncome = transactions
    .filter((t) => t.type === "income")
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpense = transactions
    .filter((t) => t.type === "expense")
    .reduce((sum, t) => sum + t.amount, 0);

  const balance = totalIncome - totalExpense;

  const recentTransactions = [...transactions].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  return (
    <ScreenContainer className="p-4">
      <ScrollView showsVerticalScrollIndicator={false}>
        <View className="mb-6">
          <Text className="text-4xl font-bold text-foreground">Financeiro</Text>
          <Text className="text-base text-muted mt-1">Controle suas finanças</Text>
        </View>

        {/* Resumo Financeiro */}
        <View className="gap-2 mb-6">
          <View className="flex-row gap-2">
            <View className="flex-1 bg-surface rounded-lg p-4 border border-border">
              <Text className="text-xs text-muted mb-2">Receitas</Text>
              <Text className="text-2xl font-bold text-foreground">
                R$ {totalIncome.toFixed(2).replace(".", ",")}
              </Text>
            </View>
            <View className="flex-1 bg-surface rounded-lg p-4 border border-border">
              <Text className="text-xs text-muted mb-2">Despesas</Text>
              <Text className="text-2xl font-bold text-error">
                R$ {totalExpense.toFixed(2).replace(".", ",")}
              </Text>
            </View>
          </View>
          <View className="bg-surface rounded-lg p-4 border border-border">
            <Text className="text-xs text-muted mb-2">Saldo</Text>
            <Text
              className="text-3xl font-bold"
              style={{ color: balance >= 0 ? colors.success : colors.error }}
            >
              R$ {balance.toFixed(2).replace(".", ",")}
            </Text>
          </View>
        </View>

        <TouchableOpacity
          onPress={() => setModalVisible(true)}
          className="rounded-lg p-4 mb-6 active:opacity-80"
          style={{ backgroundColor: colors.foreground }}
        >
          <Text style={{ color: colors.background }} className="font-semibold text-center">
            + Nova Transação
          </Text>
        </TouchableOpacity>

        {/* Lista de Transações */}
        {recentTransactions.length === 0 ? (
          <View className="items-center justify-center py-12">
            <Text className="text-muted text-center">Nenhuma transação</Text>
            <Text className="text-sm text-muted text-center mt-2">Comece adicionando suas transações!</Text>
          </View>
        ) : (
          <View className="gap-2">
            <Text className="text-sm font-semibold text-foreground mb-2">Transações Recentes</Text>
            {recentTransactions.map((transaction) => (
              <TouchableOpacity
                key={transaction.id}
                className="bg-surface rounded-lg p-4 border border-border flex-row items-center justify-between active:opacity-70"
              >
                <View className="flex-1">
                  <Text className="text-base font-semibold text-foreground">
                    {transaction.description}
                  </Text>
                  <View className="flex-row gap-2 mt-1">
                    <View
                      className="px-2 py-1 rounded text-xs"
                      style={{
                        backgroundColor: transaction.type === "income" ? colors.success : colors.error,
                      }}
                    >
                      <Text style={{ color: colors.background }} className="text-xs font-semibold">
                        {transaction.type === "income" ? "Receita" : "Despesa"}
                      </Text>
                    </View>
                    <Text className="text-xs text-muted">{transaction.category}</Text>
                    <Text className="text-xs text-muted">{transaction.date}</Text>
                  </View>
                </View>

                <View className="items-end gap-2">
                  <Text
                    className="text-lg font-bold"
                    style={{
                      color: transaction.type === "income" ? colors.success : colors.error,
                    }}
                  >
                    {transaction.type === "income" ? "+" : "-"} R$ {transaction.amount.toFixed(2).replace(".", ",")}
                  </Text>
                  <TouchableOpacity
                    onPress={() => deleteTransaction(transaction.id)}
                    className="w-6 h-6 items-center justify-center"
                  >
                    <Text className="text-lg text-muted">✕</Text>
                  </TouchableOpacity>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        )}
      </ScrollView>

      <AddTransactionModal
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
        onAdd={handleAddTransaction}
      />
    </ScreenContainer>
  );
}
