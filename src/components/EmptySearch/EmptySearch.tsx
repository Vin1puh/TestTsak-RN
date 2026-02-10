import {Image, Text, View} from "react-native";
import styles from "./SEmptySearch.ts";

export const EmptySearch = () => {
    return (
        <View style={styles.EmptySearchContainer}>
            <View style={styles.EmptySearchBlock}>
                <Image source={require("../../images/loop.png")} />
                <Text style={styles.EmptyTitle}>Мы никого не нашли</Text>
                <Text style={styles.EmptySubTitle}>Попробуй скорректировать запрос</Text>
            </View>
        </View>
    )
}