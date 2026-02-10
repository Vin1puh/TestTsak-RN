import {Image, Text, TouchableOpacity, View} from "react-native";
import styles from './SErrorComponent.ts'
import {resetUsers, fetchUsers} from "../../entities/UserStore/UserStore.tsx";

export const ErrorComponent = () => {
    const handleReload = async () => {
        resetUsers()
        await fetchUsers()
    }

    return (
        <View style={styles.ErrorContainer}>
            <Image source={require('../../images/ErrorImage.png')} />
            <Text style={styles.ErrorHeadTitle}>Какой-то сверхразум все сломал</Text>
            <Text style={styles.ErrorTitle}>Постараемся быстро починить</Text>
            <TouchableOpacity onPress={handleReload}><Text style={styles.ErrorReload}>Попробовать снова</Text></TouchableOpacity>
        </View>
    )
}