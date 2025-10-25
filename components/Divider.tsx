import { View, Text, StyleSheet } from 'react-native';
import React from 'react';
import { Colors } from '@/constants/colors';
import {Fonts} from "@/constants/fonts";

const Divider = ({title}) => {
    return (
        <View style={styles.container}>
            <View style={styles.row}>
                <View style={styles.dividerLine} />
                <Text style={styles.text}>{title}</Text>
                <View style={styles.dividerLine} />
            </View>
        </View>
    );
};

export default Divider;

const styles = StyleSheet.create({
    container: {
        marginVertical: 40,
    },
    row: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
    },
    dividerLine: {
        flex: 1,
        height: 1,
        backgroundColor: '#82A0BF',
        marginHorizontal: 10,
    },
    text: {
        color: Colors.title,
        fontSize: 11,
        fontFamily: Fonts.InterLight,
    },
});
