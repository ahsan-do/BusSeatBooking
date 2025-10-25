import { ClerkProvider } from '@clerk/clerk-expo'
import { tokenCache } from '@clerk/clerk-expo/token-cache'
import { Slot } from 'expo-router'
import SafeView from "@/components/SafeView";
import { useFonts } from 'expo-font'
import * as SplashScreen from 'expo-splash-screen'
import { useEffect } from 'react'
import {StatusBar} from "expo-status-bar";

// Keep the splash screen visible while we fetch resources
SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
    const [fontsLoaded, fontError] = useFonts({
        'Inter_18pt-Black': require('../assets/fonts/Inter_18pt-Black.ttf'),
        'Inter_18pt-Bold': require('../assets/fonts/Inter_18pt-Bold.ttf'),
        'Inter_18pt-Light': require('../assets/fonts/Inter_18pt-Light.ttf'),
        'Inter_18pt-Medium': require('../assets/fonts/Inter_18pt-Medium.ttf'),
        'Inter_18pt-Regular': require('../assets/fonts/Inter_18pt-Regular.ttf'),
        'Inter_18pt-SemiBold': require('../assets/fonts/Inter_18pt-SemiBold.ttf'),
        'Inter_18pt-Thin': require('../assets/fonts/Inter_18pt-Thin.ttf'),
    });

    useEffect(() => {
        if (fontsLoaded || fontError) {
            SplashScreen.hideAsync();
        }
    }, [fontsLoaded, fontError]);

    if (!fontsLoaded && !fontError) {
        return null;
    }

    return (
        <ClerkProvider tokenCache={tokenCache}>
            <SafeView>
                <StatusBar hidden={true} />
                <Slot />
            </SafeView>
        </ClerkProvider>
    )
}