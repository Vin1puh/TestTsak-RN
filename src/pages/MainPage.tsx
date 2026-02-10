import {View} from "react-native";
import {TopAppBar} from "../components/TopAppBar/TopAppBar.tsx";
import {PeopleList} from "../components/PeopleList/PeopleList.tsx";

export const SearchPeople = () => {


    return (
        <View>
            <TopAppBar/>
            <PeopleList/>
        </View>
    )
}