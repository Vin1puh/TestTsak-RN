import {StyleSheet} from "react-native";

export default StyleSheet.create({
    Search: {
        width: "95%",
        height: "30%",
        flexDirection: "row",
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    ActiveSearchBlock: {
        width: "80%",
        height: "100%",
        backgroundColor: "#F7F7F8",
        flexDirection: "row",
        alignItems: 'center',
        paddingHorizontal: 10,
        justifyContent: 'space-between',
        borderRadius: 20,
    },
    SearchBlock: {
        width: "100%",
        height: "100%",
        backgroundColor: "#F7F7F8",
        flexDirection: "row",
        alignItems: 'center',
        paddingHorizontal: 10,
        justifyContent: 'space-between',
        borderRadius: 20,
    },
    SearchBackButton: {
        color: "#6534FF",
        fontSize: 16,
    },
    ActiveSearchInput: {
        width: "80%",
        color: "black",
        fontSize: 16,
    },
    SearchInput: {
        width: "84%",
        color: "black",
        fontSize: 16,
    },
    SearchImage: {
        width: 24,
        height: 24,
    },
    overlay: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        justifyContent: 'flex-end',
    },
    modalContent: {
        backgroundColor: 'white',
        borderTopLeftRadius: 12,
        borderTopRightRadius: 12,
        padding: 16,
    },
    title: {
        fontSize: 18,
        fontWeight: '600',
        textAlign: 'center',
        marginBottom: 20,
        color: '#050510',
    },
    option: {
        paddingVertical: 16,
        borderBottomWidth: 1,
        borderBottomColor: '#F7F7F8',
    },
    optionLeft: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    radio: {
        width: 24,
        height: 24,
        borderRadius: 12,
        borderWidth: 2,
        borderColor: '#C3C3C6',
        marginRight: 12,
        justifyContent: 'center',
        alignItems: 'center',
    },
    radioActive: {
        borderColor: '#6534FF',
    },
    radioDot: {
        width: 12,
        height: 12,
        borderRadius: 6,
        backgroundColor: '#6534FF',
    },
    optionText: {
        fontSize: 16,
        color: '#050510',
    },
    cancelButton: {
        paddingVertical: 16,
        marginTop: 8,
        alignItems: 'center',
    },
    cancelText: {
        fontSize: 16,
        color: '#6534FF',
        fontWeight: '500',
    },
})