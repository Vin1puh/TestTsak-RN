import axios from 'axios';
import {createEffect, createStore, createEvent, sample} from 'effector';
import IUser from "../../interfaces/IUser.tsx";
import {formatDateToShort} from "../../utils/DateFormatter.tsx";

interface ApiResponse {
    items: IUser[];
}

export const fetchUsers = createEvent();
export const resetUsers = createEvent();

export const fetchUsersFx = createEffect<void, IUser[], Error>(async () => {
    const response = await axios.get<ApiResponse>(
        "https://stoplight.io/mocks/kode-frontend-team/koder-stoplight/86566464/users?__dynamic=true"
    );
    return response.data.items.map(user => ({
        ...user,
        formattedBirthday: formatDateToShort(user.birthday)
    }));
});

export const $users = createStore<IUser[]>([])
    .on(fetchUsersFx.doneData, (_, users) => users)
    .reset(resetUsers);

export const $loading = fetchUsersFx.pending;
export const $error = createStore<string | null>(null)
    .on(fetchUsersFx.failData, (_, error) => error.message)
    .reset(fetchUsersFx);

sample({
    clock: fetchUsers,
    target: fetchUsersFx,
});