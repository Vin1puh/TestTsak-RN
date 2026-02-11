import {StyleSheet} from "react-native";

export default StyleSheet.create({
    ChooseBlock: {
        width: '100%',
        height: '50%',
        alignItems: 'flex-start',
        justifyContent: 'center',
    },
    ChooseBlockTouchable: {
        height: '50%',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
    },
    ChooseBlockCircle: {
        width: 24,
        height: 24,
        borderRadius: 50,
        backgroundColor: '#6534FF',
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 12,
    },
    ChooseBlockActive: {
        width: '30%',
        height: '30%',
        backgroundColor: 'white',
        borderRadius: 50,
    },
    ChooseBlockInActive: {
        width: '80%',
        height: '80%',
        backgroundColor: 'white',
        borderRadius: 50,
    },
    ChooseBlockTitle: {
        fontSize: 16,
        fontWeight: '500',
    },
})