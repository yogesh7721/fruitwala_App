// import { StyleSheet } from "react-native";

// export default StyleSheet.create({
//     dotsContainer: {
//         flexDirection: 'row',
//         justifyContent: 'center',
//         position: 'absolute',
//         bottom: 40,
//         width: '100%',
//     },
//     dot: {
//         height: 10,
//         width: 10,
//         borderRadius: 10,
//         backgroundColor: '#57883C',
//         marginHorizontal: 5,
//     },
// })



import { StyleSheet, Dimensions } from "react-native";

const { width } = Dimensions.get("window");
const isTablet = width >= 768;

export default StyleSheet.create({
    dotsContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
        position: 'absolute',
        bottom: isTablet ? 60 : 40,
        width: '100%',
    },
    dot: {
        height: isTablet ? 15 : 10,
        width: isTablet ? 15 : 10,
        borderRadius: isTablet ? 15 : 10,
        backgroundColor: '#57883C',
        marginHorizontal: isTablet ? 8 : 5,
    },
});
