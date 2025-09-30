import { StyleSheet } from "react-native";

export default StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#F5F6FA",
    },

    card: {
        width: "95%",
        backgroundColor: "#FFFCEF",
        borderRadius: 10,
        padding: 5,
        marginHorizontal: 10,
        marginBottom: 14,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 6,
        elevation: 5,
    },
    img: {
        width: 95,
        height: 95,
        borderRadius: 12,
    },
    line: {
        borderRightColor: "#eee",
        borderRightWidth: 1,
        height: "100%",
        marginHorizontal: 15,
    },
    name: {
        fontSize: 18,
        fontWeight: "700",
        color: "#222",
    },
    price: {
        gap: 10,
        fontSize: 16,
        fontWeight: "600",
        color: "#4CAF50",
        marginTop: 4,
    },
    heading: {
        fontSize: 16,
        fontWeight: "600",
        marginTop: 8,
        marginHorizontal: 14,
        marginBottom: 1,
        color: "#0b0b0bff",
    },
    optionBox: {
        borderRadius: 8,
        padding: 5,
        width: 120,
        alignItems: "center",
        margin: 8,
        backgroundColor: "#fff",
    },
    activeOption: {
        backgroundColor: "#75c477ff",
        borderColor: "#75c477ff",
    },
    optionText: {
        fontSize: 14,
        color: "#333",
        fontWeight: "500",
    },
    dateText: {
        fontSize: 12,
        color: "#666",
        marginTop: 4,
    },
    activeText: {
        color: "#fff",
    },
    slotButton: {
        borderRadius: 8,
        paddingVertical: 10,
        paddingHorizontal: 20,
        margin: 8,
        backgroundColor: "#fff",
    },
    slotText: {
        fontSize: 14,
        color: "#333",
        fontWeight: "600",
    },
    activeSlot: {
        backgroundColor: "#75c477ff"
    },

    packageBox: {
        // borderWidth: 1,
        borderColor: "#ddd",
        borderRadius: 8,
        padding: 10,
        width: 140,
        alignItems: "center",
        margin: 8,
        backgroundColor: "#fff",
        elevation: 3,
    },
    packageText: {
        fontSize: 14,
        fontWeight: "700",
        color: "#444",
    },
    paymentCard: {
        marginVertical: 26,
        backgroundColor: "#FFFCEF",
        padding: 5,
        borderRadius: 2,
        marginHorizontal: 14,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 3 },
        marginBottom: 50
    },
    optionRow: {
        flexDirection: "row",
        alignItems: "center",
    },

    bottomCard: {
        position: "absolute",
        bottom: 0,
        left: 0,
        right: 0,
        backgroundColor: "#FFFCEF",
        padding: 16,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: -3 },
        elevation: 8,
    },
    headerRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 14,
    },
    title: {
        fontWeight: "800",
        fontSize: 16,
        color: "#111",
        marginLeft: 34
    },
    change: {
        color: "#57883C",
        fontWeight: "700",
        fontSize: 14,
    },
    addressRow: {
        // flexDirection: "row",
        alignItems: "flex-start",
        padding: 6,
        borderRadius: 16,
        backgroundColor: "#FFF",
        marginBottom: 14,
    },
    addressText: {
        marginLeft: 10,
        color: "#444",
        flex: 1,
        lineHeight: 20,
        fontSize: 14,
    },

    bottomRow: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        paddingVertical: 10,
        width: "100%",
    },

    breakout: {
        color: "#E53935",
        marginTop: 5,
        fontSize: 13,
        fontWeight: "500",
    },
    orderBtn: {
        backgroundColor: "#57883C",
        borderRadius: 3,
        overflow: "hidden",
        marginLeft: 37,
    },
    btnGradient: {
        paddingVertical: 12,
        paddingHorizontal: 20,
        borderRadius: 10,
        justifyContent: "center",
        alignItems: "center",
    },
    btnText: {
        color: "white",
        fontWeight: "800",
        fontSize: 16,
        letterSpacing: 0.8,
    },
});