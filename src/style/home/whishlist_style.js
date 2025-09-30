import { StyleSheet } from "react-native";

export default StyleSheet.create({
    container: {
        flexDirection: "row",
        marginTop: 40,
        alignItems: "center",
        justifyContent: "space-between",
        paddingHorizontal: 15,
        paddingVertical: 10,
        elevation: 3,
    },
    iconsRight: {
        flexDirection: "row",
        alignItems: "center",
        marginRight: 8
    },
    card: {
        width: '48%',
        backgroundColor: '#FFFCEF',
        borderRadius: 10,
        padding: 15,
        marginVertical: 8,
        elevation: 2,
        position: 'relative',
    },
    img: {
        width: '100%',
        height: 100,
        resizeMode: 'contain',
    },
    name: {
        fontSize: 14,
        fontWeight: '600',
        marginTop: 5,
    },
    price: {
        fontSize: 12,
        color: '#777',
    },
    heartIcon: {
        position: 'absolute',
        left: 10,
        top: 10,
        zIndex: 1,
    },
    addBtn: {
        backgroundColor: '#57883C',
        padding: 5,
        borderRadius: 20,
        position: 'absolute',
        bottom: 10,
        right: 10,
    },
});




// add media query
// import { StyleSheet, Dimensions } from "react-native";

// const { width } = Dimensions.get("window");
// const isTablet = width >= 768; // tablet breakpoint

// export default StyleSheet.create({
//     container: {
//         flexDirection: "row",
//         marginTop: isTablet ? 60 : 40,
//         alignItems: "center",
//         justifyContent: "space-between",
//         paddingHorizontal: isTablet ? 30 : 15,
//         paddingVertical: isTablet ? 20 : 10,
//         elevation: 3,
//     },
//     iconsRight: {
//         flexDirection: "row",
//         alignItems: "center",
//     },
//     card: {
//         width: isTablet ? '45%' : '48%',
//         backgroundColor: '#FFFCEF',
//         borderRadius: isTablet ? 15 : 10,
//         padding: isTablet ? 20 : 15,
//         marginVertical: isTablet ? 12 : 8,
//         elevation: 2,
//         position: 'relative',
//     },
//     img: {
//         width: '100%',
//         height: isTablet ? 150 : 100,
//         resizeMode: 'contain',
//     },
//     name: {
//         fontSize: isTablet ? 18 : 14,
//         fontWeight: '600',
//         marginTop: isTablet ? 8 : 5,
//     },
//     price: {
//         fontSize: isTablet ? 16 : 12,
//         color: '#777',
//     },
//     heartIcon: {
//         position: 'absolute',
//         left: isTablet ? 15 : 10,
//         top: isTablet ? 15 : 10,
//         zIndex: 1,
//     },
//     addBtn: {
//         backgroundColor: '#57883C',
//         padding: isTablet ? 10 : 5,
//         borderRadius: isTablet ? 25 : 20,
//         position: 'absolute',
//         bottom: isTablet ? 15 : 10,
//         right: isTablet ? 15 : 10,
//     },
// });
