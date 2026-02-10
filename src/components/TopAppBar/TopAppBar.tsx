import {View} from "react-native";
import { SearchInput } from "../SearchInput/SearchInput.tsx";
import styles from './STopAppBar.ts'
import {GroupFilter} from "../GroupFilter/GroupFilter.tsx";

export const TopAppBar = () => {
    return (
        <View style={styles.TopAppBar}>
            <View style={{height: '20%'}}></View>
            <SearchInput />
            <GroupFilter />
        </View>
    )
}