import { StyleSheet } from "react-native";

export default StyleSheet.create({
    listContainer: {
        paddingHorizontal: 10,
    },
    card: {
        width: 140,
        height: 150,
        borderRadius: 15,
        padding: 10,
        marginRight: 12,
        alignItems: 'center',
        justifyContent: 'center',
        overflow: "hidden",
    },
    image: {
        width: 80,
        height: 80,
        resizeMode: 'cover',
        marginBottom: 8,
        borderRadius: 15
    },
    title: {
        fontSize: 14,
        fontWeight: '600',
        color: '#333',
        textAlign: 'center',
    },
})




