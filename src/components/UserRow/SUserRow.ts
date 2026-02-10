import {StyleSheet} from "react-native";

export default StyleSheet.create({
    UserRowContainer: {
        width: '100%',
        height: 84,
        alignItems: 'center',
        justifyContent: 'center',
        marginVertical: 8,
    },
    UserRowBlock: {
        width: '95%',
        height: 72,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    UserAvatarBlock: {
        width: 72,
        height: '100%',
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: '50%',
        overflow: "hidden",
    },
    UserAvatar: {
        width: '100%',
        height: '100%',
        backgroundColor: '#F3F3F6',
    },
    UserNameBlock: {
        width: '60%',
        height: '60%',
        alignItems: 'flex-start',
        justifyContent: 'space-between'
    },
    LUserName: {
        width: '100%',
        borderRadius: 20,
        alignItems: 'flex-start',
        justifyContent: 'center',
    },
    UserName: {
        width: '80%',
        height: 16,
        borderRadius: 20,
        backgroundColor: '#F3F3F6',
        alignItems: 'flex-start',
        justifyContent: 'center',
    },
    LUserDepartment: {
        width: '100%',
        borderRadius: 20,
        color: '#55555C',
        alignItems: 'flex-start',
        justifyContent: 'center',
    },
    UserDepartment: {
        width: '40%',
        height: 12,
        borderRadius: 20,
        backgroundColor: '#F3F3F6',
        color: '#55555C',
        alignItems: 'flex-start',
        justifyContent: 'center',
    },
    UserBirthdate: {
        width: 55,
        flexDirection: 'row',
        justifyContent: 'flex-end',
    },
    UserBirthdateText: {
        fontSize: 16,
        color: '#55555C'
    }
})