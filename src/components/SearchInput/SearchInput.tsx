import {TextInput, Image, View, TouchableOpacity, Text, Keyboard} from "react-native";
import styles from './SSearchInput.ts'
import React, {useEffect, useState} from "react";
import {SortBottomSheet} from "../SortBottomSheet/SortBottomSheet.tsx";
import {changeSearchQuery} from "../../entities/UserStore/ChangeUserSort.tsx";

export const SearchInput = () => {
    const [isClicked, setIsClicked] = useState<boolean>(false);
    const [inputValue, setInputValue] = useState<string>('');
    const [isKeyboardVisible, setIsKeyboardVisible] = useState<boolean>(false);
    const [isSortSheetVisible, setIsSortSheetVisible] = useState<boolean>(false);

    const handleInputChange = (text: string) => {
        setInputValue(text);
        changeSearchQuery(text);
    }

    useEffect(() => {
        const keyboardDidShowListener = Keyboard.addListener(
            'keyboardDidShow',
            () => setIsKeyboardVisible(true)
        );

        const keyboardDidHideListener = Keyboard.addListener(
            'keyboardDidHide',
            () => {
                setIsKeyboardVisible(false)
                setIsClicked(false)
                Keyboard.dismiss()
            }
        );

        return () => {
            keyboardDidShowListener.remove();
            keyboardDidHideListener.remove();
        };
    }, [inputValue]);

    const handleCancel = () => {
        setIsClicked(false);
        setInputValue('');
        changeSearchQuery('')
        Keyboard.dismiss();
    };

    const handleSearchClick = () => {
        setIsClicked(true);
    };

    const handleClearInput = () => {
        setInputValue('');
        changeSearchQuery('')
        if (!isKeyboardVisible) {
            Keyboard.dismiss();
            setIsClicked(false);
        }
    };

    const handleFilterClick = () => {
        setIsSortSheetVisible(true);
    };
    return (
        <>
            {isSortSheetVisible && (
                <SortBottomSheet visible={isSortSheetVisible} onClose={() => setIsSortSheetVisible(false)}/>
            )}
            <View style={styles.Search}>

                {isClicked ? (
                    <>
                        <View style={styles.ActiveSearchBlock}>
                            <Image style={styles.SearchImage} source={require('../../images/activeSearch.png')}/>
                            <TextInput style={styles.ActiveSearchInput}
                                       value={inputValue}
                                       onChangeText={handleInputChange}
                                       cursorColor='#6534FF'
                                       placeholderTextColor='#C3C3C6'
                                       placeholder='Введи имя, тег, почту...'></TextInput>
                            {inputValue?.length > 0 ? (
                                <TouchableOpacity onPress={handleClearInput}>
                                    <Image source={require('../../images/X.png')}/></TouchableOpacity>
                            ) : (
                                <View style={styles.SearchImage}></View>
                            )}
                        </View>
                        <TouchableOpacity onPress={handleCancel}>
                            <Text style={styles.SearchBackButton}>Отмена</Text>
                        </TouchableOpacity>
                    </>
                ) : (
                    <View style={styles.SearchBlock}>
                        <Image style={styles.SearchImage} source={require('../../images/search.png')}/>
                        <TextInput onPress={handleSearchClick} style={styles.SearchInput}
                                   value={inputValue}
                                   placeholderTextColor='#C3C3C6'
                                   placeholder='Введи имя, тег, почту...'></TextInput>
                        <TouchableOpacity onPress={handleFilterClick}>
                            <Image source={require('../../images/filter.png')} />
                        </TouchableOpacity>
                    </View>
                )}
            </View>
        </>
    )
}