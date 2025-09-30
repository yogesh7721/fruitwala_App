import { StyleSheet } from "react-native";

export default StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "white",
    },
    successText: {
        marginTop: 20,
        fontSize: 24,
        fontWeight: "bold",
        color: "green",
    },
    video: {
        width: "100%",
        aspectRatio: 16 / 9,
        maxHeight: isTablet ? 600 : 400,
    },
})

// import { StyleSheet, Dimensions } from "react-native";

// const { width } = Dimensions.get("window");
// const isTablet = width >= 768;

// export default StyleSheet.create({
//     container: {
//         flex: 1,
//         backgroundColor: "white",
//         justifyContent: "center",
//         alignItems: "center",
//     },
// video: {
//     width: "100%",
//     aspectRatio: 16 / 9,
//     maxHeight: isTablet ? 600 : 400,
// },
// });
