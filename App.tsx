import {StatusBar} from 'react-native';
import {SafeAreaProvider,} from 'react-native-safe-area-context';
import {SearchPeople} from "./src/pages/MainPage.tsx";
import {useUnit} from "effector-react";
import {$error} from "./src/entities/UserStore/UserStore.tsx";
import {ErrorPage} from "./src/pages/ErrorPage.tsx";

export const App = () => {
    const error = useUnit($error);

    return (
        <SafeAreaProvider>
            <StatusBar barStyle={'light-content'}/>
            {error ? (
                <ErrorPage />
                ) : (
                <SearchPeople/>
            )}

        </SafeAreaProvider>
    );
}