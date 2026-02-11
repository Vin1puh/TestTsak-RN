import {View, Image, Text, TouchableOpacity} from "react-native";
import styles from './SUserRow.ts'
import IUser from '../../interfaces/IUser.tsx'
import React, {useState} from "react";
import {useUnit} from "effector-react";
import {$loading} from "../../entities/UserStore/UserStore.tsx";
import {UserProfile} from "../UserProfile/UserProfile.tsx";

export const UserRow:React.FC<IUser> = ({avatarUrl, firstName, lastName, departmentLabel, formattedBirthday, userTag, position, phone, longDate, age}) => {
    const loading = useUnit($loading);
    const [open, setOpen] = useState(false);

    const handleOpen = () => {
        setOpen(true);
    }
    return (
        <>
            {open && (
                <UserProfile visible={open}
                             avatarUrl={avatarUrl}
                             lastName={lastName}
                             firstName={firstName}
                             departmentLabel={departmentLabel}
                             longDate={longDate}
                             phone={phone}
                             userTag={userTag}
                             age={age}
                             position={position}
                             onClose={() => setOpen(false)}
                />
            )}
            <TouchableOpacity onPress={handleOpen} style={styles.UserRowContainer}>
                {loading ? (
                    <View style={styles.UserRowBlock}>
                        <View style={styles.UserAvatarBlock}><Image style={styles.UserAvatar}></Image></View>
                        <View style={styles.UserNameBlock}>
                            <View style={styles.UserName}></View>
                            <View style={styles.UserDepartment}></View>
                        </View>
                        <View style={styles.UserBirthdate}></View>
                    </View>
                ) : (
                    <View style={styles.UserRowBlock}>
                        <View style={styles.UserAvatarBlock}>
                            <Image source={require('../../images/Avatar.png') || {uri: avatarUrl}} style={styles.UserAvatar}/>
                        </View>
                        <View style={styles.UserNameBlock}>
                            <View style={styles.LUserName}><Text style={{fontWeight: 'medium', fontSize: 16}}>{firstName} {lastName} <Text style={{color: '#97979B', fontSize: 14}}>{userTag}</Text></Text></View>
                            <View style={styles.LUserDepartment}><Text style={{color: '#55555C', fontWeight: '400', fontSize: 13}}>{departmentLabel} {position}</Text></View>
                        </View>
                        <View style={styles.UserBirthdate}><Text style={styles.UserBirthdateText}>{formattedBirthday}</Text></View>
                    </View>
                )}
            </TouchableOpacity>
        </>
    )
}