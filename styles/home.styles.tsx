import { StyleSheet } from 'react-native';
import {Colors} from "@/constants/colors";
import {Fonts} from "@/constants/fonts";

export const homeStyles = StyleSheet.create({
    container: {
        flex: 1,

    },
    headerContainer:{
        flexDirection:'row',
        marginVertical:10,
        marginHorizontal:16,
        justifyContent:'space-between',
    },
    headerLeftContainer:{
        flexDirection:'row',
        alignItems:'center',
    },
    headerAvatar:{
        width:48,
        height:48,
        borderRadius:24,
        backgroundColor:Colors.BGT
    },
    headerTextContainer:{
        marginLeft:10,
        flexDirection:'column'
    },
    headerTitle:{
        fontFamily:Fonts.InterMedium,
        color:Colors.title
    },
    headerSubTitle:{
        fontFamily:Fonts.InterLight,
        color: Colors.subTitle
    },
    headerRightContainer:{
        width:48,
        height:48,
        borderRadius:24,
        justifyContent:'center',
        alignItems:'center',
        shadowColor: '#000',
        shadowOffset:{
            width: 0,
            height: 8,
        },
        shadowOpacity: 0.5,
        shadowRadius: 8,
        elevation: 12,
        backgroundColor:"white",
    },
    bookingContainer:{
        backgroundColor:Colors.primary,
        borderRadius:16,
        marginHorizontal:16,
        marginVertical:10,
        paddingVertical:24,
        paddingHorizontal:14,
        justifyContent:'center',
        alignItems:'center',
    },
    bookingInputContainer:{
        width:'100%',
    },
    chipContainer:{
        flexDirection:'row',
        justifyContent:'space-between',
        alignItems:'center',
        marginVertical:5,
    },
    chip:{
        borderWidth:1,
        borderColor:'white',
        borderRadius:12,
        paddingHorizontal:10,
        paddingVertical:-2,
    },
    chipText:{
        fontFamily:Fonts.InterMedium,
        color:'white',
        padding:10,
    },
    buttonFindBuses:{
        backgroundColor: "white",
        width: "100%",
        marginTop: 16,
        borderRadius: 16,
    },
    journeyText:{
        textAlign:'center',
        fontFamily:Fonts.InterBold,
        fontSize:16,
        color:Colors.title,
        marginVertical:10,
        marginHorizontal:16,
    },
    journeyContainer:{
        flex:1
    },
    listContent:{
        padding:16,
    },

    arrowContainer:{
        backgroundColor:Colors.dark,
        borderRadius:30,
        width:55,
        height:55,
        position:'absolute',
        justifyContent:'center',
        alignItems:'center',
        right:25,
        top:40,
        elevation:10,
        shadowColor: '#000',
        shadowOffset:{
            width: 0,
            height: 8,
        },
        shadowOpacity: 0.5,
        zIndex:100,
    },

})