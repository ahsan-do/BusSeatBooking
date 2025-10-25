import React, { useState, useRef } from 'react';
import {
    View,
    Text,
    Modal,
    StyleSheet,
    TextInput,
    TouchableOpacity,
    Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '@/constants/colors';
import { Fonts } from '@/constants/fonts';
import CustomButton from '@/components/CustomButton';

interface VerificationModalProps {
    visible: boolean;
    email: string;
    onVerify: (code: string) => Promise<void>;
    onResend: () => Promise<void>;
    onClose: () => void;
}

const VerificationModal: React.FC<VerificationModalProps> = ({
                                                                 visible,
                                                                 email,
                                                                 onVerify,
                                                                 onResend,
                                                                 onClose,
                                                             }) => {
    const [code, setCode] = useState(['', '', '', '', '', '']);
    const [isLoading, setIsLoading] = useState(false);
    const [isResending, setIsResending] = useState(false);
    const inputRefs = useRef<(TextInput | null)[]>([]);

    const handleCodeChange = (text: string, index: number) => {
        // Only allow numbers
        if (text && !/^\d+$/.test(text)) return;

        const newCode = [...code];
        newCode[index] = text;
        setCode(newCode);

        // Auto focus next input
        if (text && index < 5) {
            inputRefs.current[index + 1]?.focus();
        }
    };

    const handleKeyPress = (e: any, index: number) => {
        if (e.nativeEvent.key === 'Backspace' && !code[index] && index > 0) {
            inputRefs.current[index - 1]?.focus();
        }
    };

    const handleVerify = async () => {
        const verificationCode = code.join('');

        if (verificationCode.length !== 6) {
            Alert.alert('Error', 'Please enter the complete 6-digit code');
            return;
        }

        setIsLoading(true);
        try {
            await onVerify(verificationCode);
        } catch (error) {
            console.error('Verification error:', error);
        } finally {
            setIsLoading(false);
        }
    };

    const handleResend = async () => {
        setIsResending(true);
        try {
            await onResend();
            Alert.alert('Success', 'Verification code has been resent to your email');
            setCode(['', '', '', '', '', '']);
            inputRefs.current[0]?.focus();
        } catch (error) {
            Alert.alert('Error', 'Failed to resend code. Please try again.');
        } finally {
            setIsResending(false);
        }
    };

    const handleClose = () => {
        setCode(['', '', '', '', '', '']);
        onClose();
    };

    return (
        <Modal
            visible={visible}
            transparent
            animationType="slide"
            onRequestClose={handleClose}
        >
            <View style={styles.overlay}>
                <View style={styles.container}>
                    <TouchableOpacity style={styles.closeButton} onPress={handleClose}>
                        <Ionicons name="close" size={24} color={Colors.dark} />
                    </TouchableOpacity>

                    <View style={styles.iconContainer}>
                        <Ionicons name="mail-outline" size={60} color={Colors.primary} />
                    </View>

                    <Text style={styles.title}>Verify Your Email</Text>
                    <Text style={styles.subtitle}>
                        We've sent a 6-digit verification code to{'\n'}
                        <Text style={styles.email}>{email}</Text>
                    </Text>

                    <View style={styles.codeContainer}>
                        {code.map((digit, index) => (
                            <TextInput
                                key={index}
                                ref={(ref) => (inputRefs.current[index] = ref)}
                                style={[
                                    styles.codeInput,
                                    digit && styles.codeInputFilled,
                                ]}
                                value={digit}
                                onChangeText={(text) => handleCodeChange(text, index)}
                                onKeyPress={(e) => handleKeyPress(e, index)}
                                keyboardType="number-pad"
                                maxLength={1}
                                selectTextOnFocus
                            />
                        ))}
                    </View>

                    <CustomButton
                        title="Verify Email"
                        onPress={handleVerify}
                        loading={isLoading}
                        style={styles.verifyButton}
                    />

                    <TouchableOpacity
                        onPress={handleResend}
                        disabled={isResending}
                        style={styles.resendContainer}
                    >
                        <Text style={styles.resendText}>
                            Didn't receive the code?{' '}
                            <Text style={styles.resendLink}>
                                {isResending ? 'Resending...' : 'Resend'}
                            </Text>
                        </Text>
                    </TouchableOpacity>
                </View>
            </View>
        </Modal>
    );
};

const styles = StyleSheet.create({
    overlay: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
    },
    container: {
        backgroundColor: '#fff',
        borderRadius: 20,
        padding: 30,
        width: '100%',
        maxWidth: 400,
        alignItems: 'center',
    },
    closeButton: {
        position: 'absolute',
        top: 15,
        right: 15,
        padding: 5,
        zIndex: 1,
    },
    iconContainer: {
        width: 100,
        height: 100,
        borderRadius: 50,
        backgroundColor: `${Colors.primary}15`,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 20,
    },
    title: {
        fontSize: 24,
        fontFamily: Fonts.InterBold,
        color: Colors.dark,
        marginBottom: 10,
        textAlign: 'center',
    },
    subtitle: {
        fontSize: 14,
        fontFamily: Fonts.InterRegular,
        color: Colors.subTitle,
        textAlign: 'center',
        marginBottom: 30,
        lineHeight: 20,
    },
    email: {
        fontFamily: Fonts.InterSemiBold,
        color: Colors.primary,
    },
    codeContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        width: '100%',
        marginBottom: 30,
    },
    codeInput: {
        width: 50,
        height: 60,
        borderWidth: 2,
        borderColor: 'rgba(211, 10, 0, 0.3)',
        borderRadius: 12,
        fontSize: 24,
        fontFamily: Fonts.InterBold,
        color: Colors.dark,
        textAlign: 'center',
        backgroundColor: '#fff',
    },
    codeInputFilled: {
        borderColor: Colors.primary,
        backgroundColor: `${Colors.primary}10`,
    },
    verifyButton: {
        width: '100%',
        marginBottom: 20,
    },
    resendContainer: {
        padding: 10,
    },
    resendText: {
        fontSize: 14,
        fontFamily: Fonts.InterRegular,
        color: Colors.subTitle,
    },
    resendLink: {
        color: Colors.primary,
        fontFamily: Fonts.InterSemiBold,
    },
});

export default VerificationModal;