import { Stack } from "expo-router";
import * as SplashScreenModule from "expo-splash-screen";
import { useEffect, useState } from "react";
import SplashScreen from "./components/SplashScreen";
import { AuthProvider, useAuth } from "./context/AuthContext";
import LoginFlow from "./LoginFlow";

// Keep the splash screen visible while we fetch resources
SplashScreenModule.preventAutoHideAsync();

function RootContent() {
  const { isAuthenticated } = useAuth();
  const [isSplashVisible, setIsSplashVisible] = useState(true);

  useEffect(() => {
    async function hideSplash() {
      await SplashScreenModule.hideAsync();
    }

    if (!isSplashVisible) {
      hideSplash();
    }
  }, [isSplashVisible]);

  if (isSplashVisible) {
    return <SplashScreen onFinish={() => setIsSplashVisible(false)} />;
  }

  if (!isAuthenticated) {
    return <LoginFlow />;
  }

  return (
    <Stack
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
    </Stack>
  );
}

export default function RootLayout() {
  return (
    <AuthProvider>
      <RootContent />
    </AuthProvider>
  );
}
