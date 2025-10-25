import {View, Text, TouchableOpacity, ScrollView} from 'react-native'
import React from 'react'
import { useRouter } from 'expo-router'
import AsyncStorage from '@react-native-async-storage/async-storage'
import {Image} from "expo-image";
import {authStyles} from "@/styles/auth.styles";
import Logo from "@/assets/svg/logo";

const WELCOME_SEEN_KEY = 'hasSeenWelcome'

const Welcome = () => {
    const router = useRouter()

    const handleGetStarted = async () => {
        try {
            await AsyncStorage.setItem(WELCOME_SEEN_KEY, 'true')
            router.replace('/(auth)/sign-in') // or whatever your sign-in route is
        } catch (error) {
            console.error('Error saving welcome status:', error)
        }
    }

    // @ts-ignore
    return (
        <View style={authStyles.container}>
            <ScrollView
            style={authStyles.scrollContent}
            >
            <View style={authStyles.imageContainer}>
                <Logo
                width={232}
                height={202}
                />
            </View>
                    <Text style={authStyles.title}>Welcome to the App</Text>
                    <Text style={authStyles.subtitle}>An app for convenient bus seat booking,
                        schedules, payments, and travel updates
                        in Pakistan.</Text>
                    <TouchableOpacity
                        style={authStyles.authButton}
                        onPress={handleGetStarted}>
                        <Text style={authStyles.buttonText}>Get Started</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                        style={authStyles.linkContainer}
                        onPress={() => router.replace('/sign-up')}>
                        <Text style={authStyles.linkText}>Create an Account</Text>
                    </TouchableOpacity>
            </ScrollView>
        </View>
    )
}


export default Welcome