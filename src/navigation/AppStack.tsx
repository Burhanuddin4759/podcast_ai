import { DefaultTheme, NavigationContainer, Theme } from '@react-navigation/native'
import AppNavigator from './AppNavigator'
import { navigationRef } from '../utils/NavigationUtils'
import { Platform } from 'react-native';
import { Fonts } from '../constants/enums';

const AppStack = () => {

    const MyTheme: Theme = {
        ...DefaultTheme,
        colors: {
            ...DefaultTheme.colors,
            background: 'rgb(140, 201, 125)',
            primary: '#e695a4',
            text: '#FFFFFF',
            card: '#dbdede',
            border: '#1F1F1F',
            notification: '#B3B3B3',
        },
        fonts: Platform.select({
            default: {
                regular: {
                    fontFamily: Fonts.Regular,
                    fontWeight: 'normal' as const,
                },
                medium: {
                    fontFamily: Fonts.Medium,
                    fontWeight: 'normal' as const,
                },
                bold: {
                    fontFamily: Fonts.Black,
                    fontWeight: 'normal' as const,
                },
                heavy: {
                    fontFamily: Fonts.Bold,
                    fontWeight: 'normal' as const,
                },
            },
        }),
    };

    return (
        <NavigationContainer theme={MyTheme} ref={navigationRef}>
            <AppNavigator />
        </NavigationContainer>
    )
}

export default AppStack
