import { Platform } from "react-native";
import Constants from "expo-constants";

let Notifications: any = null;

// Only import notifications if not running in Expo Go
if (!Constants.appOwnership || Constants.appOwnership !== "expo") {
  Notifications = require("expo-notifications");
  
  Notifications?.setNotificationHandler?.({
    handleNotification: async () => ({
      shouldShowAlert: true,
      shouldPlaySound: true,
      shouldSetBadge: false,
      shouldShowBanner: true,
      shouldShowList: true,
    }),
  });
}

export const notificationService = {
  async registerForPushNotificationsAsync() {
    if (!Notifications) {
      console.log("Notifications not available in Expo Go");
      return;
    }

    let token;

    if (Platform.OS === "android") {
      await Notifications.setNotificationChannelAsync("default", {
        name: "default",
        importance: Notifications.AndroidImportance.MAX,
        vibrationPattern: [0, 250, 250, 250],
        lightColor: "#FF231F7C",
      });
    }

    const { status: existingStatus } =
      await Notifications.getPermissionsAsync();
    let finalStatus = existingStatus;

    if (existingStatus !== "granted") {
      const { status } = await Notifications.requestPermissionsAsync();
      finalStatus = status;
    }

    if (finalStatus !== "granted") {
      console.log("Failed to get push token for push notification!");
      return;
    }
  },

  async scheduleNotification(title: string, body: string, seconds: number = 2) {
    if (!Notifications) {
      console.log("Notifications not available in Expo Go");
      return;
    }

    await Notifications.scheduleNotificationAsync({
      content: {
        title: title,
        body: body,
      },
      trigger: {
        type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL,
        seconds: seconds,
      },
    });
  },
};
