import { StyleSheet, Dimensions } from "react-native";

const { height } = Dimensions.get("window");

export default StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#FF872C",
    },
    topHeader: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        paddingTop: -10,
        marginLeft: -10,
        paddingBottom: 10,
    },
    iconsRight: {
        flexDirection: "row",
        alignItems: "center",
        marginTop: 30,
        gap: 10,
        marginRight: 10,
    },
    image: {
        width: '100%',
        height: height * 0.3,
        resizeMode: 'contain',
    },
    detailsWrapper: {
        flex: 1,
        backgroundColor: '#FFFCEF',
        borderTopLeftRadius: 40,
        borderTopRightRadius: 40,
        marginTop: 20,
        overflow: "hidden"
    },
    details: {
        flex: 1,
        padding: 20,
    },
    title: {
        fontSize: 25,
        fontWeight: 'bold'
    },
    price: {
        fontSize: 17,
        marginVertical: 5
    },
    counterContainer: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        backgroundColor: "#57883C",
        paddingHorizontal: 15,
        paddingVertical: 7,
        borderRadius: 8,
        width: 120,
        marginTop: 5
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
    divider: {
        borderBottomColor: '#57883C',
        borderBottomWidth: 1,
        marginVertical: 10,
    },
    descTitle: {
        fontSize: 18,
        fontWeight: '600',
        marginTop: 15
    },
    descText: {
        fontSize: 15,
        marginTop: 5,
        lineHeight: 25
    },

    bottom: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 15,
        backgroundColor: "#f2f2f2",
        gap: 10,
    },
    basket: {
        borderWidth: 1,
        padding: 10,
        borderRadius: 10,
        borderColor: "#57883C"
    },
    priceTag: {
        fontSize: 16,
        fontWeight: '600'
    },
    addBtn: {
        backgroundColor: '#57883C',
        paddingVertical: 10,
        paddingHorizontal: 30,
        borderRadius: 8
    },
    addBtnText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: "600"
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
});
