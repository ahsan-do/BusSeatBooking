import { FlatList, Text, View, Alert } from "react-native";
import { Image } from "expo-image";
import { Ionicons } from "@expo/vector-icons";
import { homeStyles } from "@/styles/home.styles";
import CustomTextInput from "@/components/CustomTextInput";
import { useState } from "react";
import { Colors } from "@/constants/colors";
import CustomButton from "@/components/CustomButton";
import { busTerminals } from "@/data/busTerminals";
import BusTerminalCard from "@/components/BusTerminalCard";
import Arrow from "@/assets/svg/Arrow";

export default function Index() {
    const [boarding, setBoarding] = useState('');
    const [destination, setDestination] = useState('');

    const handleFindBuses = () => {
        console.log('Finding buses from', boarding, 'to', destination);
    };

    const handleTerminalPress = (terminal: typeof busTerminals[0]) => {
        Alert.alert(
            'Terminal Selected',
            `Bus Terminal ${terminal.terminalNumber}\nFrom: ${terminal.from}\nTo: ${terminal.to}`
        );
    };

    return (
        <View style={homeStyles.container}>
            <View style={homeStyles.headerContainer}>
                <View style={homeStyles.headerLeftContainer}>
                    <Image
                        source={require('../../assets/images/logo.png')}
                        style={homeStyles.headerAvatar}
                        contentFit='contain'
                    />
                    <View style={homeStyles.headerTextContainer}>
                        <Text style={homeStyles.headerTitle}>
                            Hello, Ahsan!
                        </Text>
                        <Text style={homeStyles.headerSubTitle}>
                            Where you want to go
                        </Text>
                    </View>
                </View>
                <View style={homeStyles.headerRightContainer}>
                    <Ionicons name='notifications-outline' size={28} color="black" />
                </View>
            </View>

            <View style={homeStyles.bookingContainer}>
                <View style={homeStyles.bookingInputContainer}>
                    <CustomTextInput
                        placeholder="Boarding From"
                        placeholderTextColor={Colors.subTitle}
                        inputContainerStyle={{
                            backgroundColor: Colors.BGT,
                        }}
                        inputStyle={{
                            backgroundColor: Colors.BGT,
                        }}
                        value={boarding}
                        onChangeText={setBoarding}
                    />
                    <View style={homeStyles.arrowContainer}>
                        <Arrow styles={homeStyles.arrow}/>
                    </View>
                    <CustomTextInput
                        placeholder="Where are you going?"
                        placeholderTextColor={Colors.subTitle}
                        inputContainerStyle={{
                            backgroundColor: Colors.BGT,
                        }}
                        inputStyle={{
                            backgroundColor: Colors.BGT,
                        }}
                        value={destination}
                        onChangeText={setDestination}
                    />
                    <View style={homeStyles.chipContainer}>
                        <View style={homeStyles.chip}>
                            <Text style={homeStyles.chipText}>Today</Text>
                        </View>
                        <View style={homeStyles.chip}>
                            <Text style={homeStyles.chipText}>Tomorrow</Text>
                        </View>
                        <View style={[homeStyles.chip, {
                            flexDirection: 'row',
                            justifyContent: 'center',
                            alignItems: 'center',
                        }]}>
                            <Ionicons
                                name="calendar-outline"
                                size={18}
                                color="white"
                                style={{ marginRight: 5 }}
                            />
                            <Text style={homeStyles.chipText}>Other</Text>
                        </View>
                    </View>
                </View>
                <CustomButton
                    title='Find Buses'
                    onPress={handleFindBuses}
                    variant='outline'
                    style={homeStyles.buttonFindBuses}
                />
            </View>

            <Text style={homeStyles.journeyText}>
                Upcoming Journeys
            </Text>

            <View style={homeStyles.journeyContainer}>
                <FlatList
                    data={busTerminals}
                    keyExtractor={(item) => item.id}
                    renderItem={({ item }) => (
                        <BusTerminalCard
                            terminal={item}
                            onPress={handleTerminalPress}
                        />
                    )}
                    contentContainerStyle={homeStyles.listContent}
                    showsVerticalScrollIndicator={false}
                />
            </View>
        </View>
    );
}