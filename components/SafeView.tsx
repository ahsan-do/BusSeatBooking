import {View} from 'react-native'
import React from 'react'
import {useSafeAreaInsets} from "react-native-safe-area-context";
import {Colors} from "@/constants/colors";
import {LinearGradient} from "expo-linear-gradient";
import {StatusBar} from "expo-status-bar";

// @ts-ignored
const SafeView = ({children}) => {
    const insets = useSafeAreaInsets()
    return (
        <View style={{paddingTop: insets.top, flex: 1,}}>
            <StatusBar style="light" hidden={true} backgroundColor="transparent" translucent />
            <LinearGradient
                colors={[Colors.BGT, Colors.BGB]}
            style={{flex: 1,}}
            >
            {children}
            </LinearGradient>
        </View>
    )
}
export default SafeView
