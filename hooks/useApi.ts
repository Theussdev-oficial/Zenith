import { useState, useCallback } from "react";

// Hook simplificado para gerenciar dados localmente
// Será expandido para conectar ao tRPC/Supabase depois

export function useApi() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleError = useCallback((err: any) => {
    setError(err?.message || "Erro ao processar requisição");
    setLoading(false);
  }, []);

  return {
    loading,
    error,
    setError,
    handleError,
    setLoading,

    // Hábitos
    habits: {
      create: async (data: any) => {
        try {
          setLoading(true);
          // TODO: Conectar ao tRPC
          return { success: true, data };
        } catch (err) {
          handleError(err);
        }
      },
      update: async (data: any) => {
        try {
          setLoading(true);
          // TODO: Conectar ao tRPC
          return { success: true, data };
        } catch (err) {
          handleError(err);
        }
      },
      delete: async (id: number) => {
        try {
          setLoading(true);
          // TODO: Conectar ao tRPC
          return { success: true };
        } catch (err) {
          handleError(err);
        }
      },
    },

    // Tarefas
    tasks: {
      create: async (data: any) => {
        try {
          setLoading(true);
          // TODO: Conectar ao tRPC
          return { success: true, data };
        } catch (err) {
          handleError(err);
        }
      },
      update: async (data: any) => {
        try {
          setLoading(true);
          // TODO: Conectar ao tRPC
          return { success: true, data };
        } catch (err) {
          handleError(err);
        }
      },
      delete: async (id: number) => {
        try {
          setLoading(true);
          // TODO: Conectar ao tRPC
          return { success: true };
        } catch (err) {
          handleError(err);
        }
      },
    },

    // Metas
    goals: {
      create: async (data: any) => {
        try {
          setLoading(true);
          // TODO: Conectar ao tRPC
          return { success: true, data };
        } catch (err) {
          handleError(err);
        }
      },
      update: async (data: any) => {
        try {
          setLoading(true);
          // TODO: Conectar ao tRPC
          return { success: true, data };
        } catch (err) {
          handleError(err);
        }
      },
      delete: async (id: number) => {
        try {
          setLoading(true);
          // TODO: Conectar ao tRPC
          return { success: true };
        } catch (err) {
          handleError(err);
        }
      },
    },

    // Transações (Finanças)
    transactions: {
      create: async (data: any) => {
        try {
          setLoading(true);
          // TODO: Conectar ao tRPC
          return { success: true, data };
        } catch (err) {
          handleError(err);
        }
      },
      update: async (data: any) => {
        try {
          setLoading(true);
          // TODO: Conectar ao tRPC
          return { success: true, data };
        } catch (err) {
          handleError(err);
        }
      },
      delete: async (id: number) => {
        try {
          setLoading(true);
          // TODO: Conectar ao tRPC
          return { success: true };
        } catch (err) {
          handleError(err);
        }
      },
    },

    // Diário
    diary: {
      create: async (data: any) => {
        try {
          setLoading(true);
          // TODO: Conectar ao tRPC
          return { success: true, data };
        } catch (err) {
          handleError(err);
        }
      },
      update: async (data: any) => {
        try {
          setLoading(true);
          // TODO: Conectar ao tRPC
          return { success: true, data };
        } catch (err) {
          handleError(err);
        }
      },
      delete: async (id: number) => {
        try {
          setLoading(true);
          // TODO: Conectar ao tRPC
          return { success: true };
        } catch (err) {
          handleError(err);
        }
      },
    },

    // Notas
    notes: {
      create: async (data: any) => {
        try {
          setLoading(true);
          // TODO: Conectar ao tRPC
          return { success: true, data };
        } catch (err) {
          handleError(err);
        }
      },
      update: async (data: any) => {
        try {
          setLoading(true);
          // TODO: Conectar ao tRPC
          return { success: true, data };
        } catch (err) {
          handleError(err);
        }
      },
      delete: async (id: number) => {
        try {
          setLoading(true);
          // TODO: Conectar ao tRPC
          return { success: true };
        } catch (err) {
          handleError(err);
        }
      },
    },

    // Pomodoro
    pomodoro: {
      create: async (data: any) => {
        try {
          setLoading(true);
          // TODO: Conectar ao tRPC
          return { success: true, data };
        } catch (err) {
          handleError(err);
        }
      },
      update: async (data: any) => {
        try {
          setLoading(true);
          // TODO: Conectar ao tRPC
          return { success: true, data };
        } catch (err) {
          handleError(err);
        }
      },
    },

    // Memórias
    memories: {
      create: async (data: any) => {
        try {
          setLoading(true);
          // TODO: Conectar ao tRPC
          return { success: true, data };
        } catch (err) {
          handleError(err);
        }
      },
      update: async (data: any) => {
        try {
          setLoading(true);
          // TODO: Conectar ao tRPC
          return { success: true, data };
        } catch (err) {
          handleError(err);
        }
      },
      delete: async (id: number) => {
        try {
          setLoading(true);
          // TODO: Conectar ao tRPC
          return { success: true };
        } catch (err) {
          handleError(err);
        }
      },
    },

    // Orçamentos
    budgets: {
      create: async (data: any) => {
        try {
          setLoading(true);
          // TODO: Conectar ao tRPC
          return { success: true, data };
        } catch (err) {
          handleError(err);
        }
      },
      update: async (data: any) => {
        try {
          setLoading(true);
          // TODO: Conectar ao tRPC
          return { success: true, data };
        } catch (err) {
          handleError(err);
        }
      },
      delete: async (id: number) => {
        try {
          setLoading(true);
          // TODO: Conectar ao tRPC
          return { success: true };
        } catch (err) {
          handleError(err);
        }
      },
    },
  };
}
