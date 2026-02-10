import {RefreshControl, ScrollView, View} from "react-native";
import {useEffect, useState} from "react";
import {UserRow} from "../UserRow/UserRow.tsx";
import {fetchUsers, $loading, resetUsers} from "../../entities/UserStore/UserStore.tsx";
import {useUnit} from "effector-react";
import {$activeSortedUsers} from "../../entities/UserStore/ChangeUserSort.tsx";
import {EmptySearch} from "../EmptySearch/EmptySearch.tsx";


export const PeopleList = () => {
    const users = useUnit($activeSortedUsers);
    const loading = useUnit($loading);

    const [refreshing, setRefreshing] = useState(false);

    const onRefresh = async () => {
        setRefreshing(true);
        try {
            resetUsers();
            await fetchUsers();
        } catch (error) {
            console.error('Ошибка при обновлении:', error);
        } finally {
            setRefreshing(false);
        }
    };

    useEffect(() => {
        fetchUsers();
    }, []);
    return(
        <ScrollView style={{backgroundColor: 'white', height: '100%'}} refreshControl={
            <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            colors={['#6534FF']}
            />}
        >
            {loading ? (
                <>
                    {[...Array(8)].map((item, index) => (
                        <UserRow key={index} {...item}/>
                    ))}
                </>
            ) : (
                <>
                    {users.length <= 0 ? (
                        <EmptySearch />
                    ) : (
                        <>
                            {users.map((user) => (
                                <UserRow key={user.id} {...user}/>
                            ))}
                            <View style={{height: 50}}></View>
                        </>
                    )}

                </>
            )}
        </ScrollView>
    )
}