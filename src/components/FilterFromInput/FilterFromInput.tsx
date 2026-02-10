import React from "react";
import {Image, TouchableOpacity} from "react-native";
import {IFilterFromInput} from "../../interfaces/IFilterFromInput.tsx";
import styles from './SFilterFromInput.ts'

export const FilterFromInput: React.FC<IFilterFromInput> = ({ handleClick }) => {
    return (
        <TouchableOpacity style={styles.button} onPress={handleClick}>
            <Image source={require('../../images/filter.png')} />
        </TouchableOpacity>
    )
}