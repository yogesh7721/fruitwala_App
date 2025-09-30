// import { StyleSheet } from "react-native";

// export default styles = StyleSheet.create({
//     container: {
//         flex: 1,
//         backgroundColor: "white",
//     },
//     header: {
//         flexDirection: "row",
//         alignItems: "center",
//         padding: 20,
//         marginTop: 40,
//     },
//     headerText: {
//         fontSize: 20,
//         color: "black",
//         marginLeft: 10,
//     },
//     card: {
//         flexDirection: "row",
//         backgroundColor: "#f5f5f5",
//         padding: 10,
//         borderRadius: 10,
//         marginVertical: 5,
//     },
//     image: {
//         width: 80,
//         height: 60,
//         borderRadius: 8,
//     },
//     info: {
//         flex: 1,
//         marginLeft: 25,
//     },
//     name: {
//         paddingTop: 10,
//         fontWeight: "bold",
//         fontSize: 16,
//     },
//     price: {
//         color: "green",
//         marginTop: 5,
//         lineHeight: 25,
//     },
//     qty: {
//         color: "#555",
//     },
//     status: {
//         flexDirection: "row",
//         // marginBottom: 20
//     },
//     statusText: {
//         marginRight: 5,
//         fontWeight: "bold",
//     },
// });




import { StyleSheet } from "react-native";

export default StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#fff",
    },
    card: {
        flexDirection: "row",
        backgroundColor: "#f9f9f9",
        borderRadius: 10,
        padding: 12,
        marginVertical: 6,
        minHeight: 100,
        position: "relative",
    },
    image: {
        width: 80,
        height: 80,
        borderRadius: 10,
    },
    infoContainer: {
        flex: 1,
        paddingLeft: 15,
        justifyContent: "center",
    },
    name: {
        fontSize: 16,
        fontWeight: "bold",
        marginBottom: 4,
    },
    price: {
        fontSize: 15,
        color: "#888",
        marginBottom: 2,
    },
    qty: {
        fontSize: 14,
        color: "#aaa",
    },

    statusContainer: {
        position: "absolute",
        top: 10,
        right: 10,
        flexDirection: "row",
        alignItems: "center",
    },
    statusText: {
        fontSize: 16,
        fontWeight: "600",
        color: "#000",
        marginRight: 4,
    },
});






