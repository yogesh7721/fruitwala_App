import { StyleSheet } from "react-native";

export default StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#DBFFDB",
    },
    btn: {
        backgroundColor: "#57883C",
        color: "white",
        marginTop: 20,
        alignSelf: "center",
        width: "170",
        paddingHorizontal: 20,
    },
    text: {
        fontFamily: "Poppins-Regular",
    }
})



// import { StyleSheet, Dimensions } from "react-native";
// const { width } = Dimensions.get("window");
// const isTablet = width >= 768;

// export default StyleSheet.create({
//     container: {
//         flex: 1,
//         backgroundColor: "#DBFFDB",
//     },
//     btn: {
//         backgroundColor: "#57883C",
//         color: "white",
//         marginTop: isTablet ? 40 : 20,
//         alignSelf: "center",
//         width: isTablet ? 250 : 170,
//         paddingHorizontal: isTablet ? 30 : 20,
//         paddingVertical: isTablet ? 14 : 10,
//         borderRadius: 8,
//     },
//     text: {
//         fontFamily: "Poppins-Regular",
//         fontSize: isTablet ? 18 : 14,
//         color: "white",
//         textAlign: "center",
//     }
// });
