import { StatusBar } from "expo-status-bar";
import "react-native-reanimated";

import HomeScreen from ".";
import Providers from "../providers";

export const unstable_settings = {
  anchor: "(tabs)",
};

export default function RootLayout() {
  return (
    <Providers>
      <HomeScreen />
      <StatusBar style="auto" />
    </Providers>
  );
}
