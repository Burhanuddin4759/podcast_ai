import { createNativeStackNavigator } from '@react-navigation/native-stack'
import { SCREEN } from '../constants/enums'
import * as ui from '../features/index'
import TabNavigator from './TabNavigator'


const Stack = createNativeStackNavigator()

const AppNavigator = () => {
  return (
    <Stack.Navigator
      screenOptions={{ headerShown: false, animation: 'fade' }}
    >
      <Stack.Screen
        name={SCREEN.SPLASH}
        component={ui.SplashScreen}
      />
      <Stack.Screen
        name={SCREEN.REGISTER}
        component={ui.RegisterScreen}
      />
      <Stack.Screen
        name={SCREEN.SIGNIN}
        component={ui.SigninScreen}
      />

      <Stack.Screen
        name={SCREEN.TABS}
        component={TabNavigator}
      />
    </Stack.Navigator>
  )
}

export default AppNavigator