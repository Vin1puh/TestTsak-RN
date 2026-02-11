import {StyleSheet} from "react-native";

export default StyleSheet.create({
    Sort: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.2)',
    },
    SortModal: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'flex-end',
    },
    SortModalBlock: {
        width: '95%',
        height: 220,
        backgroundColor: 'white',
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
        alignItems: 'center',
        justifyContent: 'center',
    },
    SortModalSpace: {
        width: '90%',
        height: '90%',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    SortModalClose: {
        width: 60,
        height: 5,
        borderRadius: 10,
        backgroundColor: '#C3C3C6',
    },
    SortModalTitle: {
        fontSize: 20,
        fontWeight: '600',
    },
    SortModalChooseBlock: {
        width: '100%',
        height: '50%',
        alignItems: 'flex-start',
        justifyContent: 'space-between',
    },
})