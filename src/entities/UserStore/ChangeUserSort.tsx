import {createStore, createEvent, combine} from 'effector'
import {$formattedUsers} from "./FormatedUserStore.tsx"
import IUser from "../../interfaces/IUser.tsx"

export type SortType = 'alphabet' | 'birthday'

export const changeSort = createEvent<SortType>()
export const $currentSort = createStore<SortType>('alphabet')
    .on(changeSort, (_, sort) => sort);

export const changeDepartmentFilter = createEvent<string | null>()
export const $selectedDepartment = createStore<string | null>(null)
    .on(changeDepartmentFilter, (_, department) => department)

export const changeSearchQuery = createEvent<string>()
export const $searchQuery = createStore<string>('')
    .on(changeSearchQuery, (_, query) => query)

export { $formattedUsers }

export const $filteredUsers = combine(
    $formattedUsers,
    $selectedDepartment,
    $searchQuery,
    (users, selectedDepartment, searchQuery): IUser[] => {
        let filtered = users;
        if (selectedDepartment) {
            filtered = filtered.filter(user => user.departmentLabel === selectedDepartment);
        }
        if (searchQuery.trim() !== '') {
            const query = searchQuery.toLowerCase().trim();
            filtered = filtered.filter(user =>
                user.firstName.toLowerCase().includes(query) || // по имени
                user.userTag.toLowerCase().includes(query) || // по нику
                user.lastName.toLowerCase().includes(query) // по фамилии
            );
        }
        return filtered;
    }
);


export const $filteredUsersByABC = combine($filteredUsers, users =>
    users.slice().sort((a, b) => a.firstName.localeCompare(b.firstName, 'ru'))
);

export const $filteredUsersByMonth = combine($filteredUsers, users => {
    const months = [
        'январь', 'февраль', 'март', 'апрель', 'май', 'июнь',
        'июль', 'август', 'сентябрь', 'октябрь', 'ноябрь', 'декабрь'
    ];
    const grouped: Record<string, IUser[]> = {};

    const now = new Date();
    const currentYear = now.getFullYear();

    users.forEach(user => {
        if (!user.birthday) return;
        try {
            const date = new Date(user.birthday);
            if (isNaN(date.getTime())) return;
            let birthdayThisYear = new Date(currentYear, date.getMonth(), date.getDate());
            if (birthdayThisYear < now) {
                birthdayThisYear = new Date(currentYear + 1, date.getMonth(), date.getDate());
            }
            (user as any).nextBirthday = birthdayThisYear.getTime();

            const monthName = months[date.getMonth()];
            if (!grouped[monthName]) {
                grouped[monthName] = [];
            }
            grouped[monthName].push(user);
        } catch {

        }
    });
    Object.keys(grouped).forEach(month => {
        grouped[month].sort((a, b) => {
            const aTime = (a as any).nextBirthday || 0;
            const bTime = (b as any).nextBirthday || 0;
            return aTime - bTime;
        });
    });
    return grouped;
});

export const $activeSortedUsers = combine(
    $filteredUsersByABC,
    $filteredUsersByMonth,
    $currentSort,
    (abcUsers, usersByMonth, sortType): IUser[] => {
        if (sortType === 'alphabet') {
            return abcUsers;
        } else {
            const monthsOrder = [
                'январь', 'февраль', 'март', 'апрель', 'май', 'июнь',
                'июль', 'август', 'сентябрь', 'октябрь', 'ноябрь', 'декабрь'
            ];
            const now = new Date();
            const currentMonthIndex = now.getMonth();

            const reorderedMonths = [
                ...monthsOrder.slice(currentMonthIndex),
                ...monthsOrder.slice(0, currentMonthIndex)
            ];

            const result: IUser[] = [];
            reorderedMonths.forEach(month => {
                if (usersByMonth[month]) {
                    result.push(...usersByMonth[month]);
                }
            });
            return result;
        }
    }
);