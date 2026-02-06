import { useAppContext } from "@/lib/app-context";
import { Transaction } from "@/shared/types";
import { generateId } from "@/lib/utils";

export function useTransactions() {
  const { state, dispatch } = useAppContext();

  const addTransaction = (transaction: Partial<Omit<Transaction, "id" | "createdAt" | "updatedAt">>) => {
    const newTransaction: Transaction = {
      id: generateId(),
      type: transaction.type || "expense",
      amount: transaction.amount || 0,
      category: transaction.category || "Outros",
      description: transaction.description || "",
      date: transaction.date || new Date().toISOString().split("T")[0],
      paymentMethod: transaction.paymentMethod || "cash",
      tags: transaction.tags || [],
      createdAt: Date.now(),
      updatedAt: Date.now(),
    };
    dispatch({ type: "SET_TRANSACTIONS", payload: [...state.transactions, newTransaction] });
    return newTransaction;
  };

  const updateTransaction = (id: string, updates: Partial<Transaction>) => {
    const updated = state.transactions.map((t) =>
      t.id === id ? { ...t, ...updates, updatedAt: Date.now() } : t
    );
    dispatch({ type: "SET_TRANSACTIONS", payload: updated });
  };

  const deleteTransaction = (id: string) => {
    dispatch({ type: "SET_TRANSACTIONS", payload: state.transactions.filter((t) => t.id !== id) });
  };

  return {
    transactions: state.transactions,
    addTransaction,
    updateTransaction,
    deleteTransaction,
  };
}
