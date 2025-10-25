import { useSignIn } from '@clerk/clerk-expo'
import { useRouter } from 'expo-router'
import {Alert, ScrollView, Text, TouchableOpacity, View} from 'react-native'
import React from 'react'
import {authStyles} from "@/styles/auth.styles";
import CustomTextInput from "@/components/CustomTextInput";
import { Checkbox } from 'expo-checkbox';
import { useState } from 'react';
import {Colors} from "@/constants/colors";
import CustomButton from "@/components/CustomButton";
import Divider from "@/components/Divider";
import Google from "@/assets/svg/Google";

export default function Page() {
    const { signIn, setActive, isLoaded } = useSignIn()
    const router = useRouter()
    const [loading, setLoading] = useState(false)
    const [emailAddress, setEmailAddress] = useState('')
    const [password, setPassword] = useState('')

    const [isChecked, setChecked] = useState(false);

    const onSignInPress = async () => {
        if (!emailAddress || !password) {
            return Alert.alert("Error", "Please fill in all fields")
        }
        setLoading(true)
        if (!isLoaded) return

        try {
            const signInAttempt = await signIn.create({
                identifier: emailAddress,
                password,
            })

            if (signInAttempt.status === 'complete') {
                await setActive({ session: signInAttempt.createdSessionId })
                router.replace('/')
            } else {
                console.error(JSON.stringify(signInAttempt, null, 2))
            }
        } catch (err) {
            console.error(JSON.stringify(err, null, 2))
        }
    }

    return (
        <View style={authStyles.container}>
            <ScrollView style={authStyles.scrollContent}>
               <Text style={authStyles.title}>Login</Text>
               <Text style={authStyles.subtitle}>Welcome back to the App</Text>

                <CustomTextInput
                label="Email Address"
                placeholder="Enter email"
                value={emailAddress}
                onChangeText={(email) => setEmailAddress(email)}
                />
                <CustomTextInput
                    label="Password"
                    placeholder="Enter password"
                    value={password}
                    onChangeText={(password) => setPassword(password)}
                    isPassword={true}
                />
                <View style={authStyles.checkBoxContainer}>
                <Checkbox
                    style={authStyles.checkBox}
                    value={isChecked}
                    onValueChange={setChecked}
                    color={isChecked ? Colors.primary : 'rgba(211,10,0,0.3)'}
                />
                <Text style={authStyles.checkBoxText} >Keep me signed in</Text>
                </View>
                <CustomButton
                    title="Login"
                    onPress={onSignInPress}
                    style={{marginTop: 20}}
                    loading={loading}
                    disabled={ !emailAddress || !password}
                />
                <Divider title="or Sign in with"/>
                <CustomButton
                    title="Continue with Google"
                    onPress={onSignInPress}
                    variant="secondary"
                    icon={<Google width={24} height={24} />}
                />
                <TouchableOpacity
                    style={[authStyles.linkContainer, {marginTop: 70}]}
                    onPress={() => router.replace('/sign-up')}>
                    <Text style={authStyles.linkText}>Create an Account</Text>
                </TouchableOpacity>
            </ScrollView>

        </View>
    )
}