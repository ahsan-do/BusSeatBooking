import { useAuth } from '@clerk/clerk-expo'
import { useEffect, useState } from 'react'
import { useRouter, useSegments, Stack } from 'expo-router'
import AsyncStorage from '@react-native-async-storage/async-storage'
import { ActivityIndicator, View } from 'react-native'

const WELCOME_SEEN_KEY = 'hasSeenWelcome'

export default function AuthRoutesLayout() {
    const { isSignedIn } = useAuth()
    const segments = useSegments()
    const router = useRouter()
    const [hasSeenWelcome, setHasSeenWelcome] = useState<boolean | null>(null)

    useEffect(() => {
        checkWelcomeStatus()
    }, [])

    useEffect(() => {
        if (hasSeenWelcome === null) return // Still loading

        const inAuthGroup = segments[0] === '(auth)'
        const currentRoute = segments[segments.length - 1]

        console.log('Current route:', currentRoute)
        console.log('isSignedIn:', isSignedIn)
        console.log('hasSeenWelcome:', hasSeenWelcome)

        // Don't redirect if on success screen
        if (currentRoute === 'success') {
            return
        }

        if (isSignedIn) {
            router.replace('/')
        } else if (!hasSeenWelcome && currentRoute !== 'welcome') {
            router.replace('/(auth)/welcome')
        } else if (hasSeenWelcome && currentRoute === 'welcome') {
            // If they've seen welcome but are on welcome screen, redirect to sign-in
            router.replace('/(auth)/sign-in')
        }
    }, [isSignedIn, hasSeenWelcome, segments])

    const checkWelcomeStatus = async () => {
        try {
            const value = await AsyncStorage.getItem(WELCOME_SEEN_KEY)
            console.log('Welcome flag value:', value)
            setHasSeenWelcome(value === 'true')
        } catch (error) {
            console.error('Error checking welcome status:', error)
            setHasSeenWelcome(false)
        }
    }

    // Show loading while checking
    if (hasSeenWelcome === null) {
        return (
            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                <ActivityIndicator size="large" />
            </View>
        )
    }

    return <Stack screenOptions={{ headerShown: false }} />
}