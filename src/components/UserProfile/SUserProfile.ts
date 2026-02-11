import {StyleSheet} from "react-native";

export default StyleSheet.create({
    UserProfileBlock: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
    UserProfileSpace: {
      width: '90%',
      height: '90%',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    UserProfileTopBlock: {
        width: '100%',
        height: 250,
        backgroundColor: '#F7F7F8',
        alignItems: 'center',
        justifyContent: 'center',
    },
    UserProfileBottomBlock: {
        width: '100%',
        height: '70%',
        alignItems: 'center',
        justifyContent: 'center',
    },
    UserProfileBottomSpace: {
        width: '90%',
        height: '90%',
    },
    CloseLine: {
        width: '100%',
        alignItems: 'flex-start',
        justifyContent: 'center',
    },
    Avatar: {
        width: 104,
        height: 104,
    },
    UserProfileTitle: {
        fontSize: 24,
        fontWeight: 700,
    },
    UserProfileTitleTag: {
        fontSize: 18,
        fontWeight: 400,
        color: '#97979B'
    },
    UserProfileText: {
        fontSize: 14,
        fontWeight: 400,
        color: '#55555C'
    },
    InfoLine: {
        width: '100%',
        height: 60,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    InfoLineTitle: {
        fontSize: 16,
        fontWeight: 500,
        width: '65%',
    },
    InfoLineSubTitle: {
        width: '20%',
        textAlign: 'right',
        fontSize: 16,
        fontWeight: 500,
        color: '#97979B',
    }
})