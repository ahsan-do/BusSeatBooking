import React from 'react';
import { View } from 'react-native';
import { Redirect, Tabs } from 'expo-router';
import { useAuth } from '@clerk/clerk-expo';
import { Colors } from '@/constants/colors';
import { Home, Ticket, Wallet, Settings } from '@/assets/svg/NavIcons';

const TabsLayout = () => {
    const { isSignedIn, isLoaded } = useAuth();

    if (!isLoaded) return null;
    if (!isSignedIn) return <Redirect href={'/(auth)/sign-in'} />;

    return (
        <Tabs
            screenOptions={{
                headerShown: false,
                tabBarShowLabel: false,
                tabBarStyle: {
                    backgroundColor: Colors.primary,
                    paddingBottom: 9,
                    paddingTop: 12,
                    paddingHorizontal: 24,
                    height: 72,
                    borderTopRightRadius:24,
                    borderTopLeftRadius:24,

                },
            }}
        >
            <Tabs.Screen
                name="index"
                options={{
                    title: 'Home',
                    tabBarIcon: ({ focused }) => (
                        <TabIcon focused={focused} Icon={Home} />
                    ),
                }}
            />
            <Tabs.Screen
                name="tickets"
                options={{
                    title: 'Tickets',
                    tabBarIcon: ({ focused }) => (
                        <TabIcon focused={focused} Icon={Ticket} />
                    ),
                }}
            />
            <Tabs.Screen
                name="wallet"
                options={{
                    title: 'Payments',
                    tabBarIcon: ({ focused }) => (
                        <TabIcon focused={focused} Icon={Wallet} />
                    ),
                }}
            />
            <Tabs.Screen
                name="settings"
                options={{
                    title: 'Settings',
                    tabBarIcon: ({ focused }) => (
                        <TabIcon focused={focused} Icon={Settings} />
                    ),
                }}
            />
        </Tabs>
    );
};

export default TabsLayout;

// ✅ Reusable icon wrapper component
const TabIcon = ({ focused, Icon }: { focused: boolean; Icon: React.FC<any> }) => {
    const color = focused ? '#000' : '#fff'

    return (
        <View
            style={{
                backgroundColor: focused ? '#fff' : 'transparent',
                borderRadius: 9999,
                width: 48,
                height: 48,
                justifyContent: 'center',
                alignItems: 'center',
                shadowColor: '#000',
                shadowOpacity: focused ? 0.15 : 0,
                shadowOffset: { width: 0, height: 2 },
                shadowRadius: 4,
                elevation: focused ? 3 : 0,
            }}
        >
            <Icon  stroke={color} width={28} height={28} />
        </View>
    )
}

