import { StyleSheet } from "react-native";

export default StyleSheet.create({
    container: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 10,
        paddingTop: 50,
        paddingBottom: 15,
    },
    selectBox: {
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#4CAF50',
        borderRadius: 8,
        paddingHorizontal: 10,
        paddingVertical: 4,
        flex: 1,
        marginHorizontal: 10,
    },
    selectText: {
        fontSize: 14,
        color: '#4CAF50',
        flex: 1,
    },
    iconsRight: {
        flexDirection: 'row',
        alignItems: 'center',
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

