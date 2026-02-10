import {View} from "react-native";
import {ErrorComponent} from "../components/ErrorComponent/ErrorComponent.tsx";

export const ErrorPage = () => {
    return(
        <View style={{backgroundColor: 'white', flex: 1, alignItems: 'center', justifyContent:'center'}}>
            <ErrorComponent />
        </View>
    )
}