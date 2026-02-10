import { ScrollView, TouchableOpacity, Text, View } from "react-native";
import { useUnit } from "effector-react";
import {
    changeDepartmentFilter,
    $selectedDepartment,
} from "../../entities/UserStore/ChangeUserSort.tsx";
import styles from './SGroupFilter.ts';
import {$formattedUsers} from "../../entities/UserStore/FormatedUserStore.tsx";

export const GroupFilter = () => {
    const users = useUnit($formattedUsers);
    const selectedDepartment = useUnit($selectedDepartment);

    const uniqueDepartments = Array.from(
        new Set(users.map(user => user.departmentLabel).filter(Boolean))
    ).sort((a, b) => a.localeCompare(b, 'ru'));

    const departments = [
        { label: 'Все', count: users.length },
        ...uniqueDepartments.map(label => ({
            label
        }))
    ];

    const handleDepartmentPress = (department: string) => {
        changeDepartmentFilter(department === 'Все' ? null : department);
    };

    return (
        <View style={styles.GroupFilter}>
            <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
            >
                {departments.map(({ label }) => (
                    <TouchableOpacity
                        key={label}
                        style={[
                            styles.FilterButton,
                            selectedDepartment === label ||
                            (selectedDepartment === null && label === 'Все')
                                ? styles.FilterButtonActive : ''
                        ]}
                        onPress={() => handleDepartmentPress(label)}
                    >
                        <Text style={[
                            styles.FilterText,
                            selectedDepartment === label ||
                            (selectedDepartment === null && label === 'Все')
                                ? styles.FilterTextActive
                                : styles.FilterTextInactive
                        ]}>
                            {label}
                        </Text>
                    </TouchableOpacity>
                ))}
            </ScrollView>
        </View>
    );
};