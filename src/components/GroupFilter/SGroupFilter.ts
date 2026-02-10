import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
    GroupFilter: {
        width: '95%',
        height: '22%',
    },
    FilterButton: {
        paddingHorizontal: 10,
    },
    FilterButtonActive: {
        borderBottomWidth: 2,
        color: 'black',
        borderColor: '#6534FF',
    },
    FilterText: {
        fontSize: 15,
        fontWeight: '500',
    },
    FilterTextActive: {
        color: 'black',
    },
    FilterTextInactive: {
        color: '#97979B',
    },
});

export default styles;