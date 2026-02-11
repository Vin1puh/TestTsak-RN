import {Modal, Text, TouchableOpacity, View} from "react-native";
import ISortModal from "../../interfaces/ISortModal.tsx";
import styles from './SSortBottomSheet.ts'
import {useEffect, useState} from "react";
import {ChooseBlock} from "../ChooseBlock/ChooseBlock.tsx";
import {$currentSort, changeSort} from "../../entities/UserStore/ChangeUserSort.tsx";
import {useUnit} from "effector-react";

export const SortBottomSheet: React.FC<ISortModal> = ({visible, onClose}) => {
    const [open, setOpen] = useState(false);
    const [isClicked, setIsClicked] = useState({alphabet: false, birthday: false});
    const currentSort = useUnit($currentSort);

    useEffect(() => {
        if (visible) {
            setIsClicked({
                alphabet: currentSort === 'alphabet',
                birthday: currentSort === 'birthday'
            });
            setTimeout(() => {
                setOpen(true);
            }, 100);
        } else {
            setOpen(false);
        }
    }, [visible])

    const ChooseClick = (sort: 'alphabet' | 'birthday') => {
        changeSort(sort)
        setIsClicked({alphabet: sort === 'alphabet', birthday: sort === 'birthday'})
    }
    return (
        <Modal animationType='fade' transparent={true} visible={visible}>
            <View style={styles.Sort}>
                {open && (
                    <Modal animationType='slide' transparent={true}>
                        <View style={styles.SortModal}>
                            <View style={styles.SortModalBlock}>
                                <View style={styles.SortModalSpace}>
                                    <TouchableOpacity onPress={onClose} style={styles.SortModalClose}></TouchableOpacity>
                                    <Text style={styles.SortModalTitle}>Сортировка</Text>
                                    <View style={styles.SortModalChooseBlock}>
                                        <ChooseBlock onPress={() => ChooseClick('alphabet')} text='По алфавиту' isClicked={isClicked.alphabet}/>
                                        <ChooseBlock onPress={() => ChooseClick('birthday')} text='По дню рождения' isClicked={isClicked.birthday}/>
                                    </View>
                                    <View></View>
                                </View>
                            </View>
                        </View>
                    </Modal>
                )}
            </View>
        </Modal>
    )
}