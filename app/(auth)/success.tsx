import React, { useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '@/constants/colors';
import { Fonts } from '@/constants/fonts';
import CustomButton from '@/components/CustomButton';
import {authStyles} from "@/styles/auth.styles";
import {Image} from "expo-image";

const SuccessScreen = () => {
    const router = useRouter();

    const handleSignIn = () => {
        router.replace('/(auth)/sign-in');
    };

    return (
        <View style={styles.container}>
            <View style={styles.content}>
                <View style={authStyles.imageContainer}>
                   <Image
                    source={require('../../assets/images/congratulation.png')}
                    style={{width:197, height:232}}
                    contentFit='contain'
                   />
                </View>

                <Text style={styles.title}>Congratulations!</Text>
                <Text style={styles.subtitle}>
                    Thank you for signing up with us!
                </Text>

                <CustomButton
                    title="Sign In Now"
                    onPress={handleSignIn}
                    style={styles.button}
                />
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
    },
    content: {
        alignItems: 'center',
        width: '100%',
        maxWidth: 400,
    },
    iconContainer: {
        marginBottom: 40,
    },
    title: {
        fontSize: 28,
        fontFamily: Fonts.InterBold,
        color: Colors.dark,
        textAlign: 'center',
        marginBottom: 15,
    },
    subtitle: {
        fontSize: 16,
        fontFamily: Fonts.InterRegular,
        color: Colors.subTitle,
        textAlign: 'center',
        marginBottom: 40,
        lineHeight: 24,
    },
    button: {
        width: '100%',
    },
});

export default SuccessScreen;