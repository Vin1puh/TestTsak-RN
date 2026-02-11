import IChooseBlock from "../../interfaces/IChooseBlock.tsx";
import {Text, TouchableOpacity, View} from "react-native";
import styles from "./SChooseBlock.ts";

export const ChooseBlock: React.FC<IChooseBlock> = ({isClicked, text, onPress}) => {
    return(
        <View style={styles.ChooseBlock}>
            <TouchableOpacity style={styles.ChooseBlockTouchable} onPress={onPress}>
                <View style={styles.ChooseBlockCircle}>
                    {isClicked ? (
                        <View style={styles.ChooseBlockActive}></View>
                    ) : (
                        <View style={styles.ChooseBlockInActive}></View>
                    )}
                </View>
                <Text style={styles.ChooseBlockTitle}>{text}</Text>
            </TouchableOpacity>
        </View>
    )
}