import {combine} from 'effector';
import {formatDateToShort} from '../../utils/DateFormatter.tsx';
import {$users} from "./UserStore.tsx";

const departmentLabels: Record<string, string> = {
    'android': 'Android',
    'ios': 'iOS',
    'design': 'Дизайн',
    'management': 'Менеджмент',
    'qa': 'QA',
    'back_office': 'Бэк-офис',
    'frontend': 'Frontend',
    'hr': 'HR',
    'pr': 'PR',
    'backend': 'Backend',
    'support': 'Техподдержка',
    'analytics': 'Аналитика'
};

export const $formattedUsers = combine($users, users =>
    users.map(user => ({
        ...user,
        formattedBirthday: formatDateToShort(user.birthday),
        departmentLabel: user.department ? (departmentLabels[user.department] || user.department) : '',
    }))
);