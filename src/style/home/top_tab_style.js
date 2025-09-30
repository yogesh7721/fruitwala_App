import { StyleSheet } from "react-native";

export default StyleSheet.create({
    container: {
        alignItems: 'center',
    },
    searchContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#fff',
        borderRadius: 50,
        paddingHorizontal: 10,
        width: '95%',
        elevation: 3,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 3,
        alignSelf: "center",
    },
    searchInput: {
        flex: 1,
        fontSize: 14,
        color: '#333',
    },
    scrollContent: {
        justifyContent: 'center',
        alignItems: 'center',
        flexGrow: 1,
    },
    tab: {
        alignItems: 'center',
        marginHorizontal: 15,
        marginVertical: 25,
        paddingBottom: 5,
    },
    icon: {
        width: 50,
        height: 50,
        borderRadius: 25,
    },
    text: {
        marginTop: 5,
        fontSize: 12,
        color: '#000',
    },
    inactiveText: {
        opacity: 0.5,
    },
    underline: {
        height: 2,
        backgroundColor: 'orange',
        width: '80%',
        marginTop: 2,
        borderRadius: 2,
    },
})


