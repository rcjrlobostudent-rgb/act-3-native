import { StyleSheet } from "react-native";

export default StyleSheet.create({
    container:{
        flex: 1,
        justifyContent:'center',
        alignItems: 'center',
        backgroundColor: '#f5f5f5',
    },

    title:{
        fontSize:22,
        fontWeight:'bold',
        marginBottom:40,
    },
    buttonContainer:{
        marginVertical:10,
        width:200,
    },
    input: {
        width: 250,
        height: 40,
        borderColor: '#ccc',
        borderWidth: 1,
        marginBottom: 15,
        paddingHorizontal: 10,
        backgroundColor: '#fff',
        borderRadius: 5,
    },
})
