// import { Dimensions, StyleSheet } from "react-native";

// // const { width, height } = Dimensions.get('window');

// export default StyleSheet.create({
//     topImg: {
//         width: "100%",
//         height: 500,
//         resizeMode: "cover",
//         borderBottomLeftRadius: 35,
//         borderBottomRightRadius: 35,
//     },
//     text: {
//         width: 255,
//         textAlign: "center",
//         marginVertical: 20,
//         fontSize: 20,
//         fontStyle: 'italic',
//         lineHeight: 32,
//         alignSelf: "center",
//     },
//     video: {
//         width: '100%',
//         height: 800,
//     },
//     splashText: {
//         width: 255,
//         textAlign: "center",
//         padding: 10,
//         fontSize: 20,
//         fontWeight: "semibold",
//         lineHeight: 40,
//         alignSelf: "center",
//     },
//     imageBackground: {
//         flex: 1,
//         justifyContent: 'flex-end',
//     },
//     bottomContainer: {
//         height: 300,
//         backgroundColor: '#d4f7c5',
//         borderTopLeftRadius: 150,
//         borderTopRightRadius: 150,
//         alignItems: 'center',
//         justifyContent: 'center',
//         paddingTop: 40,
//     },
//     title: {
//         // marginBottom: 30,
//         fontSize: 35,
//         lineHeight: 45,
//         fontWeight: "semibold",
//         color: '#4d6a3d',
//     },
// })



// import { Dimensions, StyleSheet } from "react-native";

// const { width, height } = Dimensions.get('window');
// const isTablet = width >= 768; // tablet size

// export default StyleSheet.create({
//     topImg: {
//         width: "100%",
//         height: isTablet ? 700 : 500,
//         resizeMode: "cover",
//         borderBottomLeftRadius: isTablet ? 50 : 35,
//         borderBottomRightRadius: isTablet ? 50 : 35,
//     },
//     text: {
//         width: isTablet ? 400 : 255,
//         textAlign: "center",
//         marginVertical: isTablet ? 30 : 20,
//         fontSize: isTablet ? 28 : 20,
//         fontStyle: 'italic',
//         lineHeight: isTablet ? 40 : 32,
//         alignSelf: "center",
//     },
//     video: {
//         width: '100%',
//         height: isTablet ? 1000 : 800,
//     },
//     splashText: {
//         width: isTablet ? 400 : 255,
//         textAlign: "center",
//         padding: isTablet ? 15 : 10,
//         fontSize: isTablet ? 28 : 20,
//         fontWeight: "600",
//         lineHeight: isTablet ? 50 : 40,
//         alignSelf: "center",
//     },
//     imageBackground: {
//         flex: 1,
//         justifyContent: 'flex-end',
//     },
//     bottomContainer: {
//         height: isTablet ? height * 0.55 : height * 0.45,
//         backgroundColor: '#d4f7c5',
//         borderTopLeftRadius: isTablet ? 200 : 150,
//         borderTopRightRadius: isTablet ? 200 : 150,
//         alignItems: 'center',
//         justifyContent: 'center',
//         paddingTop: isTablet ? 60 : 40,
//     },
//     title: {
//         fontSize: isTablet ? 45 : 35,
//         lineHeight: isTablet ? 55 : 45,
//         fontWeight: "600",
//         color: '#4d6a3d',
//     },
// });




import { Dimensions, StyleSheet } from "react-native";

const { width, height } = Dimensions.get('window');
const isTablet = width >= 768; // tablet size

export default StyleSheet.create({
    // topImg: {
    //     width: "100%",
    //     height: isTablet ? height * 0.45 : 500, // tablet वर dynamic height
    //     resizeMode: "cover",
    //     borderBottomLeftRadius: isTablet ? 60 : 35,
    //     borderBottomRightRadius: isTablet ? 60 : 35,
    // },
    topImg: {
        width: "100%",
        height: isTablet ? 800 : 500,
        resizeMode: "cover",
        borderBottomLeftRadius: isTablet ? 90 : 35,
        borderBottomRightRadius: isTablet ? 50 : 35,
    },
    text: {
        width: isTablet ? 420 : 255,
        textAlign: "center",
        marginVertical: isTablet ? 30 : 20,
        fontSize: isTablet ? 28 : 20,
        fontStyle: 'italic',
        lineHeight: isTablet ? 40 : 32,
        alignSelf: "center",
    },
    video: {
        width: '100%',
        height: isTablet ? height * 0.7 : 800,
    },
    splashText: {
        width: isTablet ? 420 : 255,
        textAlign: "center",
        padding: isTablet ? 15 : 10,
        fontSize: isTablet ? 28 : 20,
        fontWeight: "600",
        lineHeight: isTablet ? 50 : 40,
        alignSelf: "center",
    },
    imageBackground: {
        flex: 1,
        justifyContent: 'flex-end',
    },
    bottomContainer: {
        height: isTablet ? 300 : 300,
        backgroundColor: '#d4f7c5',
        borderTopLeftRadius: isTablet ? 200 : 150,
        borderTopRightRadius: isTablet ? 200 : 150,
        alignItems: 'center',
        justifyContent: 'center',
        resizeMode: "cover",
        // paddingTop: isTablet ? 40 : 40,
    },
    title: {
        fontSize: isTablet ? 45 : 35,
        lineHeight: isTablet ? 55 : 45,
        fontWeight: "600",
        color: '#4d6a3d',
    },
});
