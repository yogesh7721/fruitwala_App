import { Dimensions, StyleSheet } from "react-native";
const { width, height } = Dimensions.get('window');


export default StyleSheet.create({
    container: {
        flexDirection: "row",
        marginTop: 40,
        alignItems: "center",
        justifyContent: "space-between",
        paddingHorizontal: 15,
        paddingVertical: 10,
    },
    iconsRight: {
        flexDirection: "row",
        alignItems: "center",
        marginRight: 10
    },
    card: {
        width: "100%",
        backgroundColor: "#FFFCEF",
        borderRadius: 10,
        borderColor: "",
        padding: 6,
    },
    img: {
        width: 90,
        height: 90,
        resizeMode: "contain",
    },
    line: {
        borderRightColor: "#ccc",
        borderRightWidth: 1,
        height: 100,
        marginHorizontal: 30,
    },
    name: {
        fontSize: 18,
        fontWeight: "600",
    },
    price: {
        fontSize: 15,
        color: "#777",
        lineHeight: 30
    },
    btn: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: "#28a745",
        borderRadius: 6,
        width: 90,
        height: 30,
        marginTop: 70,
        marginLeft: 30
    },
    button: {
        paddingHorizontal: 12,
        paddingVertical: 2,
    },
    btnText: {
        fontSize: 16,
        fontWeight: "bold",
        color: "white",
    },
    removeBtn: {
        backgroundColor: "white",
        borderWidth: 1,
        borderColor: "red",
        paddingVertical: 6,
        paddingHorizontal: 12,
        borderRadius: 8,
        alignItems: "center",
        justifyContent: "center",
        height: 30,
    },
    removeText: {
        fontSize: 14,
        color: "red",
    },
    counterContainer: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        backgroundColor: "#57883C",
        paddingHorizontal: 15,
        borderRadius: 8,
        width: 80,
        height: 30,
        marginLeft: 10
    },
    btn: {
        fontSize: 20,
        color: "white",
        fontWeight: "bold",
    },
    qty: {
        fontSize: 20,
        color: "white",
        fontWeight: "bold",
    },
    addBtn: {
        backgroundColor: "green",
        borderRadius: 20,
        width: 30,
        height: 30,
        alignItems: "center",
        justifyContent: "center",
        position: "absolute",
        top: 1,
        right: 1,
    },
    billcard: {
        backgroundColor: "#FFFCEF",
        // borderWidth: 0.3,
        // borderRadius: 10,
        // marginTop: 30,
        // paddingVertical: 20,
        padding: 8,
    },
    content: {
        gap: 10,
        padding: 5,
    },
    row: {
        flexDirection: "row",
        justifyContent: "space-between",
    },
    iconWrapper: {
        position: "relative",
        marginRight: 12,
    },
    badge: {
        position: "absolute",
        right: -8,
        top: -5,
        backgroundColor: "#FF872C",
        borderRadius: 10,
        minWidth: 18,
        height: 18,
        justifyContent: "center",
        alignItems: "center",
        paddingHorizontal: 3,
    },
    badgeText: {
        color: "white",
        fontSize: 10,
        fontWeight: "bold",
    },
})
