import { StatusBar } from "expo-status-bar";
import "react-native-reanimated";

import { Stack } from "expo-router";
import Providers from "../providers";

export const unstable_settings = {
  anchor: "(tabs)",
};

export default function RootLayout() {
  return (
    <Providers>
      <Stack>
        <Stack.Screen
          name="index"
          options={{ title: "Tasks", headerShown: false }}
        />
      </Stack>
      <StatusBar style="auto" />
    </Providers>
  );
}
