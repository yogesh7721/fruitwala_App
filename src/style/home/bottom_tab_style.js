import { StyleSheet } from "react-native";

export default StyleSheet.create({
    tabBar: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        alignItems: 'center',
        backgroundColor: '#d4f7c5',
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
        paddingVertical: 10,
    },
    tabItem: {
        alignItems: 'center',
    },
    label: {
        fontSize: 12,
        marginTop: 4,
    },
})




// import { StyleSheet, Dimensions } from "react-native";
// const { width } = Dimensions.get("window");
// const isTablet = width >= 768;

// export default StyleSheet.create({
//     tabBar: {
//         flexDirection: 'row',
//         justifyContent: 'space-around',
//         alignItems: 'center',
//         backgroundColor: '#d4f7c5',
//         borderTopLeftRadius: 20,
//         borderTopRightRadius: 20,
//         paddingVertical: isTablet ? 20 : 10,
//     },
//     tabItem: {
//         alignItems: 'center',
//     },
//     label: {
//         fontSize: isTablet ? 16 : 12,
//         marginTop: isTablet ? 8 : 4,
//     },
// });
