export default interface IUserProfile {
    firstName: string;
    lastName: string;
    avatarUrl: string;
    position?: string;
    birthday?: string;
    phone: string;
    userTag: string;
    longDate: string;
    age: string;
    visible: boolean;
    departmentLabel: string;
    onClose: () => void;
}