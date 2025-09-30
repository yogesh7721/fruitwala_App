import { StyleSheet } from "react-native";

export default StyleSheet.create({
    listContainer: {
        padding: 6,
    },
    card: {
        padding: 12,
        borderRadius: 8,
        backgroundColor: '#f0f1efff',
        elevation: 1,
        marginHorizontal: 10,
        marginVertical: 15
    },
    row: {
        flexDirection: 'row',
        alignItems: 'flex-start',
    },
    addressText: {
        flex: 1,
        marginLeft: 12,
    },
    nameText: {
        fontWeight: 'bold',
        fontSize: 15,
        marginBottom: 2,
    },
    addressLine: {
        color: '#666',
        fontSize: 13,
        lineHeight: 22
    },
    actions: {
        alignItems: 'flex-end',
        justifyContent: 'space-between',
    },
    editText: {
        color: '#000',
        fontSize: 13,
        marginTop: 2,
    },
    saveButton: {
        marginTop: 12,
        borderRadius: 6,
        paddingVertical: 6,
        margin: 15
    },
})





// import { StyleSheet, Dimensions } from "react-native";
// const { width } = Dimensions.get("window");
// const isTablet = width >= 768;

// export default StyleSheet.create({
//     listContainer: {
//         padding: isTablet ? 24 : 16,
//     },
//     card: {
//         padding: isTablet ? 24 : 16,
//         borderRadius: 10,
//         backgroundColor: '#f9f9f9',
//         marginBottom: isTablet ? 24 : 16,
//         elevation: 1,
//     },
//     row: {
//         flexDirection: 'row',
//         alignItems: 'flex-start',
//     },
//     addressText: {
//         flex: 1,
//         marginLeft: isTablet ? 18 : 12,
//     },
//     nameText: {
//         fontWeight: 'bold',
//         fontSize: isTablet ? 20 : 15,
//         marginBottom: isTablet ? 4 : 2,
//     },
//     addressLine: {
//         color: '#666',
//         fontSize: isTablet ? 16 : 13,
//     },
//     actions: {
//         alignItems: 'flex-end',
//         justifyContent: 'space-between',
//     },
//     editText: {
//         color: '#000',
//         fontSize: isTablet ? 16 : 13,
//         marginTop: isTablet ? 4 : 2,
//     },
//     saveButton: {
//         marginTop: isTablet ? 20 : 12,
//         borderRadius: 6,
//         paddingVertical: isTablet ? 12 : 6,
//         margin: isTablet ? 25 : 15,
//     },
// });
