import IUserProfile from "../../interfaces/IUserProfile.tsx";
import {Image, Modal, Text, TouchableOpacity, View} from "react-native";
import styles from "./SUserProfile.ts";

export const UserProfile: React.FC<IUserProfile> = ({
                                                        onClose,
                                                        firstName,
                                                        lastName,
                                                        visible,
                                                        departmentLabel,
                                                        longDate,
                                                        age,
                                                        avatarUrl,
                                                        phone,
                                                        position,
                                                        userTag
                                                    }) => {

    return (
        <Modal visible={visible} animationType='fade'>
            <View style={styles.UserProfileBlock}>
                <View style={styles.UserProfileTopBlock}>
                    <View style={styles.UserProfileSpace}>
                        <View style={styles.CloseLine}>
                            <TouchableOpacity onPress={onClose}><Image source={require('../../images/Left.png')}/></TouchableOpacity>
                        </View>
                        <Image style={styles.Avatar} source={require('../../images/Avatar.png') || {uri: avatarUrl}}/>
                        <Text style={styles.UserProfileTitle}>{firstName} {lastName} <Text style={styles.UserProfileTitleTag}>{userTag}</Text></Text>
                        <Text style={styles.UserProfileText}>{departmentLabel} {position}</Text>
                    </View>
                </View>
                <View style={styles.UserProfileBottomBlock}>
                    <View style={styles.UserProfileBottomSpace}>
                        <View style={styles.InfoLine}>
                            <Image source={require('../../images/favorite.png')}/>
                            <Text style={styles.InfoLineTitle}>{longDate}</Text>
                            <Text style={styles.InfoLineSubTitle}>{age} года</Text>
                        </View>
                        <View style={styles.InfoLine}>
                            <Image source={require('../../images/phone.png')}/>
                            <Text style={styles.InfoLineTitle}>+7 {phone}</Text>
                            <Text style={styles.InfoLineSubTitle}></Text>
                        </View>
                    </View>
                </View>
            </View>

        </Modal>
    )
}