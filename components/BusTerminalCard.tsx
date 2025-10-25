import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Colors } from '@/constants/colors';
import { Fonts } from '@/constants/fonts';

interface BusTerminal {
    id: string;
    terminalNumber: number;
    from: string;
    to: string;
    departureTime: string;
    departureDate: string;
}

interface BusTerminalCardProps {
    terminal: BusTerminal;
    onPress?: (terminal: BusTerminal) => void;
}

const BusTerminalCard: React.FC<BusTerminalCardProps> = ({ terminal, onPress }) => {
    return (
        <TouchableOpacity
            style={styles.card}
            onPress={() => onPress?.(terminal)}
            activeOpacity={0.7}
        >
            <View style={styles.leftSection}>
                <View style={styles.numberBadge}>
                    <Text style={styles.numberText}>{terminal.terminalNumber}</Text>
                </View>
                <View style={styles.terminalInfo}>
                    <Text style={styles.terminalTitle}>Bus terminal {terminal.terminalNumber}</Text>
                    <View style={styles.routeContainer}>
                        <Text style={styles.routeLabel}>From :</Text>
                        <Text style={styles.routeValue}>{terminal.from}</Text>
                    </View>
                    <View style={styles.routeContainer}>
                        <Text style={styles.routeLabel}>to :</Text>
                        <Text style={styles.routeValue}>{terminal.to}</Text>
                    </View>
                </View>
            </View>

            <View style={styles.rightSection}>
                <Text style={styles.departureLabel}>departure time</Text>
                <Text style={styles.departureTime}>{terminal.departureTime}</Text>
                <Text style={styles.departureDate}>{terminal.departureDate}</Text>
            </View>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    card: {
        flexDirection: 'row',
        backgroundColor: '#fff',
        borderRadius: 16,
        marginBottom: 16,
        overflow: 'hidden',
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
    },
    leftSection: {
        flex: 1,
        flexDirection: 'row',
    },
    numberBadge: {
        backgroundColor: Colors.primary,
        width: 60,
        justifyContent: 'center',
        alignItems: 'center',
        borderTopLeftRadius: 16,
        borderBottomLeftRadius: 16,
    },
    numberText: {
        fontSize: 32,
        fontFamily: Fonts.InterBold,
        color: '#fff',
    },
    terminalInfo: {
        flex: 1,
        padding: 16,
        justifyContent: 'center',
    },
    terminalTitle: {
        fontSize: 16,
        fontFamily: Fonts.InterSemiBold,
        color: Colors.dark,
        marginBottom: 8,
    },
    routeContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 4,
    },
    routeLabel: {
        fontSize: 14,
        fontFamily: Fonts.InterLight,
        color: Colors.subTitle,
        marginRight: 4,
    },
    routeValue: {
        fontSize: 14,
        fontFamily: Fonts.InterMedium,
        color: Colors.dark,
    },
    rightSection: {
        backgroundColor: '#1a1a1a',
        paddingVertical: 16,
        paddingHorizontal: 20,
        justifyContent: 'center',
        alignItems: 'center',
        borderTopRightRadius: 16,
        borderBottomRightRadius: 16,
        minWidth: 140,
    },
    departureLabel: {
        fontSize: 10,
        fontFamily: Fonts.InterLight,
        color: '#fff',
        marginBottom: 4,
    },
    departureTime: {
        fontSize: 18,
        fontFamily: Fonts.InterBold,
        color: '#fff',
        marginBottom: 2,
    },
    departureDate: {
        fontSize: 12,
        fontFamily: Fonts.InterMedium,
        color: '#fff',
    },
});

export default BusTerminalCard;