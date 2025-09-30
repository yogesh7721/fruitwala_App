import { Dimensions, StyleSheet } from "react-native";
const { width, height } = Dimensions.get('window');

export default StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#fff",
        paddingHorizontal: 16,
    },
    // header: {
    //     marginTop: 50,
    //     marginBottom: 20,
    // },
    backbtn: {
        flexDirection: "row",
        alignItems: "center",
        gap: 8,
    },
    backText: {
        fontSize: 20,
        fontWeight: "600",
        color: "#000",
    },
    profileRow: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        paddingVertical: 12,
        borderBottomColor: "#ddd",
    },
    initials: {
        width: 50,
        height: 50,
        borderRadius: 25,
        backgroundColor: "#57883C",
        alignItems: "center",
        justifyContent: "center",
        marginRight: 12,
    },
    initialsText: {
        color: "#fff",
        fontSize: 18,
        fontWeight: "bold",
    },
    info: {
        flex: 1,
    },
    name: {
        fontSize: 16,
        fontWeight: "600",
        color: "#000",
    },
    email: {
        fontSize: 14,
        color: "#555",
        lineHeight: 25
    },
    phone: {
        fontSize: 14,
        color: "#555",
    },
    edit: {
        color: "#57883C",
        fontSize: 16,
        fontWeight: "500",
    },
    card: {
        flexDirection: "row",
        justifyContent: "space-evenly",
        paddingTop: 20,
        marginTop: 20,
        paddingBottom: 25,
        backgroundColor: "#57883C",
        borderRadius: 8,
    },
    option: {
        alignItems: "center",
    },
    icon: {
        backgroundColor: "white",
        height: 50,
        width: 50,
        borderRadius: 25,
        alignItems: "center",
        justifyContent: "center",
        marginBottom: 8,
    },
    label: {
        color: "#fff",
        fontSize: 14,
        fontWeight: "500",
    },
});





// import { Dimensions, StyleSheet } from "react-native";

// const { width } = Dimensions.get("window");

// export default StyleSheet.create({
//     container: {
//         flex: 1,
//         backgroundColor: "#fff",
//         paddingHorizontal: width < 400 ? 10 : 16,
//     },
//     backbtn: {
//         flexDirection: "row",
//         alignItems: "center",
//         gap: width < 400 ? 5 : 8,
//     },
//     backText: {
//         fontSize: width < 400 ? 16 : 20,
//         fontWeight: "600",
//         color: "#000",
//     },
//     profileRow: {
//         flexDirection: "row",
//         alignItems: "center",
//         justifyContent: "space-between",
//         paddingVertical: 12,
//         borderBottomColor: "#ddd",
//     },
//     initials: {
//         width: width < 400 ? 40 : 50,
//         height: width < 400 ? 40 : 50,
//         borderRadius: width < 400 ? 20 : 25,
//         backgroundColor: "#57883C",
//         alignItems: "center",
//         justifyContent: "center",
//         marginRight: 12,
//     },
//     initialsText: {
//         color: "#fff",
//         fontSize: width < 400 ? 14 : 18,
//         fontWeight: "bold",
//     },
//     info: {
//         flex: 1,
//     },
//     name: {
//         fontSize: width < 400 ? 14 : 16,
//         fontWeight: "600",
//         color: "#000",
//     },
//     email: {
//         fontSize: width < 400 ? 12 : 14,
//         color: "#555",
//         lineHeight: width < 400 ? 20 : 25,
//     },
//     phone: {
//         fontSize: width < 400 ? 12 : 14,
//         color: "#555",
//     },
//     edit: {
//         color: "#57883C",
//         fontSize: width < 400 ? 14 : 16,
//         fontWeight: "500",
//     },
//     card: {
//         flexDirection: "row",
//         justifyContent: "space-evenly",
//         paddingTop: width < 400 ? 15 : 20,
//         marginTop: 20,
//         paddingBottom: width < 400 ? 20 : 25,
//         backgroundColor: "#57883C",
//         borderRadius: 8,
//     },
//     option: {
//         alignItems: "center",
//     },
//     icon: {
//         backgroundColor: "white",
//         height: width < 400 ? 40 : 50,
//         width: width < 400 ? 40 : 50,
//         borderRadius: width < 400 ? 20 : 25,
//         alignItems: "center",
//         justifyContent: "center",
//         marginBottom: 8,
//     },
//     label: {
//         color: "#fff",
//         fontSize: width < 400 ? 12 : 14,
//         fontWeight: "500",
//     },
// });
