import React, { useState } from 'react';
import {
    View,
    TextInput,
    Text,
    StyleSheet,
    TouchableOpacity,
    TextInputProps,
    ViewStyle,
    TextStyle,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '@/constants/colors';
import { Fonts } from '@/constants/fonts';

interface CustomTextInputProps extends TextInputProps {
    label?: string;
    error?: string;
    leftIcon?: keyof typeof Ionicons.glyphMap;
    rightIcon?: keyof typeof Ionicons.glyphMap;
    onRightIconPress?: () => void;
    containerStyle?: ViewStyle;
    inputContainerStyle?: ViewStyle;
    inputStyle?: TextStyle;
    isPassword?: boolean;
}

const CustomTextInput: React.FC<CustomTextInputProps> = ({
                                                             label,
                                                             error,
                                                             leftIcon,
                                                             rightIcon,
                                                             onRightIconPress,
                                                             containerStyle,
                                                             inputContainerStyle,
                                                             inputStyle,
                                                             isPassword = false,
                                                             ...textInputProps
                                                         }) => {
    const [isFocused, setIsFocused] = useState(false);
    const [isPasswordVisible, setIsPasswordVisible] = useState(false);

    const togglePasswordVisibility = () => {
        setIsPasswordVisible(!isPasswordVisible);
    };

    return (
        <View style={[styles.container, containerStyle]}>
            {label && <Text style={styles.label}>{label}</Text>}

            <View
                style={[
                    styles.inputContainer,
                    isFocused && styles.inputFocused,
                    error && styles.inputError,
                    inputContainerStyle,
                ]}
            >
                {leftIcon && (
                    <Ionicons
                        name={leftIcon}
                        size={20}
                        color={isFocused ? Colors.primary : Colors.subTitle}
                        style={styles.leftIcon}
                    />
                )}

                <TextInput
                    style={[
                        styles.textInput,
                        leftIcon && styles.textInputWithLeftIcon,
                        (rightIcon || isPassword) && styles.textInputWithRightIcon,
                        inputStyle,
                    ]}
                    placeholderTextColor={Colors.placeholderText}
                    onFocus={() => setIsFocused(true)}
                    onBlur={() => setIsFocused(false)}
                    secureTextEntry={isPassword && !isPasswordVisible}
                    {...textInputProps}
                />

                {isPassword && (
                    <TouchableOpacity
                        onPress={togglePasswordVisibility}
                        style={styles.rightIcon}
                    >
                        <Ionicons
                            name={isPasswordVisible ? 'eye-off-outline' : 'eye-outline'}
                            size={20}
                            color={Colors.placeholderText}
                        />
                    </TouchableOpacity>
                )}

                {rightIcon && !isPassword && (
                    <TouchableOpacity
                        onPress={onRightIconPress}
                        style={styles.rightIcon}
                    >
                        <Ionicons
                            name={rightIcon}
                            size={20}
                            color={isFocused ? Colors.primary : Colors.subTitle}
                        />
                    </TouchableOpacity>
                )}
            </View>

            {error && <Text style={styles.errorText}>{error}</Text>}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        marginBottom: 16,
    },
    label: {
        fontSize: 12,
        fontFamily: Fonts.InterLight,
        color: Colors.dark,
        marginBottom: 8,
    },
    inputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#ffffff',
        borderRadius: 16,
        borderWidth: 1,
        borderColor: 'rgba(211, 10, 0, 0.3)',
        paddingHorizontal: 16,
        minHeight: 56,
    },
    inputFocused: {
        borderColor: Colors.primary,
        borderWidth: 2,
    },
    inputError: {
        borderColor: '#FF3B30',
    },
    textInput: {
        flex: 1,
        fontSize: 16,
        fontFamily: Fonts.InterLight,
        color: Colors.dark,
        paddingVertical: 16,
    },
    textInputWithLeftIcon: {
        paddingLeft: 8,
    },
    textInputWithRightIcon: {
        paddingRight: 8,
    },
    leftIcon: {
        marginRight: 8,
    },
    rightIcon: {
        marginLeft: 8,
        padding: 4,
    },
    errorText: {
        fontSize: 12,
        fontFamily: Fonts.InterRegular,
        color: '#FF3B30',
        marginTop: 4,
        marginLeft: 4,
    },
});

export default CustomTextInput;