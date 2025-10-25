import * as React from 'react';
import { Alert, ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { useSignUp, useClerk } from '@clerk/clerk-expo';
import { useRouter } from 'expo-router';
import { authStyles } from '@/styles/auth.styles';
import CustomTextInput from '@/components/CustomTextInput';
import { Checkbox } from 'expo-checkbox';
import { Colors } from '@/constants/colors';
import CustomButton from '@/components/CustomButton';
import Divider from '@/components/Divider';
import Google from '@/assets/svg/Google';
import { useState } from 'react';
import { Fonts } from '@/constants/fonts';
import VerificationModal from '@/components/verify-email';

export default function SignUpScreen() {
    const { isLoaded, signUp, setActive } = useSignUp();
    const { signOut } = useClerk();
    const router = useRouter();

    const [name, setName] = useState('');
    const [emailAddress, setEmailAddress] = useState('');
    const [password, setPassword] = useState('');
    const [showVerificationModal, setShowVerificationModal] = useState(false);
    const [isChecked, setChecked] = useState(false);
    const [isLoading, setLoading] = useState(false);

    const onSignUpPress = async () => {
        if (!name || !emailAddress || !password) {
            return Alert.alert('Error', 'Please fill in all fields');
        }

        if (!isChecked) {
            return Alert.alert('Error', 'Please accept the terms of service');
        }

        setLoading(true);
        if (!isLoaded) return;

        try {
            await signUp.create({
                emailAddress: emailAddress,
                password,
                firstName: name,
            });

            await signUp.prepareEmailAddressVerification({ strategy: 'email_code' });
            setShowVerificationModal(true);
        } catch (err: any) {
            Alert.alert('Error', err.errors?.[0]?.message || 'Something went wrong');
            console.error(JSON.stringify(err, null, 2));
        } finally {
            setLoading(false);
        }
    };

    const onVerifyEmail = async (code: string) => {
        if (!isLoaded) return;

        try {
            const completeSignUp = await signUp.attemptEmailAddressVerification({
                code,
            });

            if (completeSignUp.status === 'complete') {
                // Don't set active session - just close modal and navigate
                setShowVerificationModal(false);

                // Use setTimeout to ensure modal closes before navigation
                setTimeout(() => {
                    router.replace('/(auth)/success');
                }, 100);
            } else {
                Alert.alert('Error', 'Verification failed. Please try again.');
            }
        } catch (err: any) {
            Alert.alert('Error', err.errors?.[0]?.message || 'Invalid verification code');
            throw err;
        }
    };

    const onResendCode = async () => {
        if (!isLoaded) return;

        try {
            await signUp.prepareEmailAddressVerification({ strategy: 'email_code' });
        } catch (err: any) {
            Alert.alert('Error', err.errors?.[0]?.message || 'Failed to resend code');
            throw err;
        }
    };

    return (
        <>
            <View style={authStyles.container}>
                <ScrollView style={authStyles.scrollContent}>
                    <Text style={authStyles.title}>Create an Account</Text>
                    <Text style={authStyles.subtitle}>Welcome to the App</Text>

                    <CustomTextInput
                        label="Name"
                        placeholder="Enter name"
                        value={name}
                        onChangeText={setName}
                        leftIcon="person-outline"
                    />

                    <CustomTextInput
                        label="Email Address"
                        placeholder="Enter email"
                        value={emailAddress}
                        onChangeText={setEmailAddress}
                        keyboardType="email-address"
                        autoCapitalize="none"
                        leftIcon="mail-outline"
                    />

                    <CustomTextInput
                        label="Password"
                        placeholder="Enter password"
                        value={password}
                        onChangeText={setPassword}
                        isPassword={true}
                        leftIcon="lock-closed-outline"
                    />

                    <View style={authStyles.checkBoxContainer}>
                        <Checkbox
                            style={authStyles.checkBox}
                            value={isChecked}
                            onValueChange={setChecked}
                            color={isChecked ? Colors.primary : 'rgba(211,10,0,0.3)'}
                        />
                        <Text style={authStyles.checkBoxText}>
                            By continuing, you agree to our{' '}
                            <Text style={{ color: Colors.primary, fontFamily: Fonts.InterLight }}>
                                terms of service.
                            </Text>
                        </Text>
                    </View>

                    <CustomButton
                        title="Create Account"
                        onPress={onSignUpPress}
                        style={{ marginTop: 20 }}
                        loading={isLoading}
                        disabled={!isChecked}
                    />

                    <Divider title="or Sign up with" />

                    <CustomButton
                        title="Continue with Google"
                        onPress={() => Alert.alert('Info', 'Google sign-in coming soon')}
                        variant="secondary"
                        icon={<Google width={24} height={24} />}
                    />

                    <TouchableOpacity
                        style={[authStyles.linkContainer, { marginTop: 40 }]}
                        onPress={() => router.replace('/(auth)/sign-in')}
                    >
                        <Text
                            style={[
                                authStyles.linkText,
                                {
                                    color: 'rgba(211,10,0,0.5)',
                                    fontFamily: Fonts.InterLight,
                                },
                            ]}
                        >
                            Already have an account?
                            <Text
                                style={{
                                    color: Colors.primary,
                                    fontFamily: Fonts.InterMedium,
                                }}
                            >
                                {' '}
                                Sign in here
                            </Text>
                        </Text>
                    </TouchableOpacity>
                </ScrollView>
            </View>

            <VerificationModal
                visible={showVerificationModal}
                email={emailAddress}
                onVerify={onVerifyEmail}
                onResend={onResendCode}
                onClose={() => setShowVerificationModal(false)}
            />
        </>
    );
}