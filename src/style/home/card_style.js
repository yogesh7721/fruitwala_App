import { StyleSheet } from "react-native";

export default StyleSheet.create({
    sectionWrapper: {
        height: 1,
        backgroundColor: "#FF872C",
        alignSelf: "stretch",
        marginBottom: 12,
    },
    list: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
    },
    card: {
        width: '48%',
        backgroundColor: '#FFFCEF',
        borderRadius: 10,
        padding: 20,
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
})






// import { StyleSheet, Dimensions } from "react-native";
// const { width } = Dimensions.get("window");
// const isTablet = width >= 768;

// export default StyleSheet.create({
//     list: {
//         flexDirection: 'row',
//         flexWrap: 'wrap',
//         justifyContent: 'space-between',
//     },
//     card: {
//         width: isTablet ? '30%' : '48%',
//         backgroundColor: '#FFFCEF',
//         borderRadius: 10,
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
//         padding: isTablet ? 8 : 5,
//         borderRadius: 20,
//         position: 'absolute',
//         bottom: isTablet ? 15 : 10,
//         right: isTablet ? 15 : 10,
//     },
// });
