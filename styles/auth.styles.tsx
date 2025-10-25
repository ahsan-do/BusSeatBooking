import { StyleSheet, Dimensions } from "react-native";
import { Colors } from "@/constants/colors";
import {Fonts} from "@/constants/fonts";

const { height } = Dimensions.get("window");

export const authStyles = StyleSheet.create({
    container: {
        flex: 1,
    },
    keyboardView: {
        flex: 1,
    },
    scrollContent: {
        flexGrow: 1,
        paddingHorizontal: 24,
        paddingTop: height * 0.10,
    },
    imageContainer: {
        height: height * 0.3,
        marginBottom: 30,
        justifyContent: "center",
        alignItems: "center",
    },
    image: {
        width: 252,
        height: 220,
    },
    title: {
        fontSize: 24,
        fontWeight: "bold",
        color: Colors.title,
        textAlign: "center",
        marginBottom: 17,
        fontFamily: Fonts.InterBold,
    },
    subtitle: {
        fontSize: 15,
        color: Colors.subTitle,
        textAlign: "center",
        marginBottom: 50,
        marginHorizontal:10,
        fontFamily: Fonts.InterLight,
    },
    formContainer: {
        flex: 1,
    },
    inputContainer: {
        marginBottom: 20,
        position: "relative",
    },
    textInput: {
        fontSize: 16,
        color: Colors.dark,
        paddingVertical: 16,
        paddingHorizontal: 20,
        backgroundColor: Colors.BGT,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: Colors.primary,
    },
    eyeButton: {
        position: "absolute",
        right: 16,
        top: 16,
        padding: 4,
    },
    authButton: {
        backgroundColor: Colors.primary,
        paddingVertical: 18,
        marginHorizontal: 30,
        borderRadius: 30,
        marginTop: 20,
        marginBottom: 30,
    },
    buttonDisabled: {
        opacity: 0.7,
    },
    buttonText: {
        fontSize: 16,
        color : "#ffffff",
        fontWeight: "600",
        textAlign: "center",
        fontFamily:Fonts.InterBold,
    },
    linkContainer: {
        alignItems: "center",
        paddingBottom: 20,
    },
    linkText: {
        fontSize: 16,
        color: Colors.primary,
        fontFamily: Fonts.InterMedium

    },
    link: {
        fontWeight: "600",
    },
    checkBoxContainer:{
        flexDirection: "row",
    },
    checkBox:{
        marginRight: 10,
    },
    checkBoxText:{
        fontSize: 12,
        color: Colors.title,
        fontFamily: Fonts.InterLight,
    }
});