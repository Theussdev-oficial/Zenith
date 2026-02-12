import { useEffect, useCallback } from "react";
import { useQueryClient } from "@tanstack/react-query";

/**
 * Hook para sincronizar dados em tempo real
 * Escuta eventos do servidor e invalida queries do React Query
 */
export function useRealtimeSync(channel: string, queryKey: string[]) {
  const queryClient = useQueryClient();

  useEffect(() => {
    // Em produção, isso se conectaria a Supabase Realtime ou WebSockets
    // Por enquanto, usamos polling simples
    const interval = setInterval(() => {
      queryClient.invalidateQueries({ queryKey });
    }, 5000); // Atualiza a cada 5 segundos

    return () => clearInterval(interval);
  }, [queryClient, queryKey, channel]);
}

/**
 * Hook para sincronizar múltiplos canais
 */
export function useRealtimeSyncMultiple(
  channels: Array<{ channel: string; queryKey: string[] }>
) {
  const queryClient = useQueryClient();

  useEffect(() => {
    const interval = setInterval(() => {
      channels.forEach(({ queryKey }) => {
        queryClient.invalidateQueries({ queryKey });
      });
    }, 5000);

    return () => clearInterval(interval);
  }, [queryClient, channels]);
}
