import { StyleSheet } from "react-native";

export default styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 16,
        backgroundColor: 'white',
    },
    input: {
        marginBottom: 12,
    },
    button: {
        marginTop: 20,
        borderRadius: 6,
        paddingVertical: 6,
    },
    deliverycard: {
        padding: 15,
        backgroundColor: "#FFFCEF",
        borderRadius: 10,
    },
    addressText: {
        marginLeft: 8,
        color: "grey",
        flex: 1,
        lineHeight: 20,
    },
    bottomRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginTop: 15,
    },
    price: {
        fontWeight: "bold",
        fontSize: 17,
    },
    breakout: {
        color: "red",
        marginTop: 3,
    },
    orderBtn: {
        backgroundColor: "green",
        borderRadius: 6,
        width: 120,
        height: 40,
        justifyContent: "center",
    },
    btnText: {
        color: "white",
        marginLeft: 20,
        fontWeight: "bold"
    }
});





// import { StyleSheet, Dimensions } from "react-native";
// const { width } = Dimensions.get("window");
// const isTablet = width >= 768;

// export default styles = StyleSheet.create({
//     container: {
//         flex: 1,
//         padding: isTablet ? 30 : 16,
//         backgroundColor: 'white',
//     },
//     input: {
//         marginBottom: isTablet ? 20 : 12,
//     },
//     button: {
//         marginTop: isTablet ? 30 : 20,
//         borderRadius: 6,
//         paddingVertical: isTablet ? 12 : 6,
//     },
//     deliverycard: {
//         padding: isTablet ? 25 : 15,
//         backgroundColor: "#FFFCEF",
//         borderRadius: 10,
//     },
//     addressText: {
//         marginLeft: isTablet ? 12 : 8,
//         color: "grey",
//         flex: 1,
//         lineHeight: isTablet ? 28 : 20,
//     },
//     bottomRow: {
//         flexDirection: "row",
//         justifyContent: "space-between",
//         alignItems: "center",
//         marginTop: isTablet ? 25 : 15,
//     },
//     price: {
//         fontWeight: "bold",
//         fontSize: isTablet ? 22 : 17,
//     },
//     breakout: {
//         color: "red",
//         marginTop: isTablet ? 6 : 3,
//     },
//     orderBtn: {
//         backgroundColor: "green",
//         borderRadius: 6,
//         width: isTablet ? 180 : 120,
//         height: isTablet ? 50 : 40,
//         justifyContent: "center",
//     },
//     btnText: {
//         color: "white",
//         marginLeft: isTablet ? 30 : 20,
//         fontWeight: "bold",
//         fontSize: isTablet ? 18 : 14,
//     }
// });
