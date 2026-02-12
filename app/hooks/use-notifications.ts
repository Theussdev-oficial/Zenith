import { useEffect } from "react";
import * as Notifications from "expo-notifications";
import { Platform } from "react-native";

/**
 * Hook para configurar notificações push
 */
export function useNotifications() {
  useEffect(() => {
    // Configurar handler de notificação
    Notifications.setNotificationHandler({
      handleNotification: async () => ({
        shouldShowAlert: true,
        shouldPlaySound: true,
        shouldSetBadge: true,
      }),
    });

    // Pedir permissão em iOS
    if (Platform.OS === "ios") {
      (async () => {
        const { status } = await Notifications.requestPermissionsAsync();
        if (status !== "granted") {
          console.warn("Notification permission not granted");
        }
      })();
    }

    // Listener para notificações recebidas
    const subscription = Notifications.addNotificationResponseReceivedListener(
      (response) => {
        console.log("Notification received:", response);
      }
    );

    return () => {
      subscription.remove();
    };
  }, []);

  /**
   * Agendar notificação local
   */
  const scheduleNotification = async (
    title: string,
    body: string,
    seconds: number = 60
  ) => {
    try {
      await Notifications.scheduleNotificationAsync({
        content: {
          title,
          body,
          sound: "default",
          badge: 1,
        },
        trigger: { seconds },
      });
    } catch (error) {
      console.error("Error scheduling notification:", error);
    }
  };

  /**
   * Agendar notificação diária
   */
  const scheduleDailyNotification = async (
    title: string,
    body: string,
    hour: number = 9,
    minute: number = 0
  ) => {
    try {
      await Notifications.scheduleNotificationAsync({
        content: {
          title,
          body,
          sound: "default",
          badge: 1,
        },
        trigger: {
          hour,
          minute,
          repeats: true,
        },
      });
    } catch (error) {
      console.error("Error scheduling daily notification:", error);
    }
  };

  return {
    scheduleNotification,
    scheduleDailyNotification,
  };
}
