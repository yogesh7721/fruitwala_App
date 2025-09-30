// import { StyleSheet, Dimensions } from "react-native";

// const { width, height } = Dimensions.get("window");
// const isTablet = width >= 768;

// export default StyleSheet.create({
//     topImage: {
//         width: "100%",
//         height: isTablet ? 500 : 350,
//         resizeMode: "cover",
//         borderBottomLeftRadius: isTablet ? 300 : 200,
//     },
//     inputContainer: {
//         marginHorizontal: isTablet ? 40 : 20,
//         marginVertical: isTablet ? 50 : 30,
//     },
//     input: {
//         marginBottom: 10,
//     },
//     otpWrapper: {
//         margin: isTablet ? 30 : 20,
//         padding: isTablet ? 12 : 8,
//         flexDirection: "row",
//         justifyContent: "center",
//     },
//     otpWrapperFocused: {
//         borderColor: '#57883C',
//     },
//     otpBox: {
//         width: isTablet ? 70 : 55,
//         height: isTablet ? 70 : 55,
//         borderWidth: 2,
//         borderColor: "#57883C",
//         borderRadius: 10,
//         justifyContent: "center",
//         alignItems: "center",
//         marginHorizontal: 8,
//         backgroundColor: "#fff",
//     },
//     otpInstruction: {
//         color: "#57883C",
//         textAlign: "center",
//         fontSize: isTablet ? 24 : 18,
//         marginTop: isTablet ? 80 : 50,
//         marginBottom: isTablet ? 30 : 20,
//         fontWeight: "bold",
//     },
//     otpInfoText: {
//         color: "#57883C",
//         textAlign: "center",
//         fontSize: isTablet ? 20 : 16,
//         marginTop: isTablet ? 30 : 20,
//     }
// });



import { StyleSheet, Dimensions } from "react-native";

const { width } = Dimensions.get("window");
const isTablet = width >= 768;

export default StyleSheet.create({
    topImage: {
        width: "100%",
        height: isTablet ? 500 : 350,
        resizeMode: "cover",
        borderBottomLeftRadius: isTablet ? 300 : 200,
    },
    inputContainer: {
        marginHorizontal: isTablet ? 40 : 20,
        marginVertical: isTablet ? 50 : 30,
    },
    input: {
        marginBottom: 10,
    },
    otpWrapper: {
        marginTop: isTablet ? 40 : 30,
        flexDirection: "row",
        justifyContent: "center",
        alignItems: "center",
    },
    otpBox: {
        width: isTablet ? 70 : 55,
        height: isTablet ? 70 : 55,
        borderWidth: 2,
        borderColor: "#57883C",
        borderRadius: 10,
        justifyContent: "center",
        alignItems: "center",
        marginHorizontal: isTablet ? 12 : 8,
        backgroundColor: "#fff",
    },
    otpInstruction: {
        color: "#57883C",
        textAlign: "center",
        fontSize: isTablet ? 24 : 18,
        marginTop: isTablet ? 80 : 50,
        marginBottom: isTablet ? 5 : 5,
        fontWeight: "bold",
    },
    otpInfoText: {
        color: "#57883C",
        textAlign: "center",
        fontSize: isTablet ? 20 : 16,
        marginTop: isTablet ? 30 : 20,
    }
});
