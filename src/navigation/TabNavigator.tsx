import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import { SCREEN } from '../constants/enums'
import * as ui from '../features/index'
import CustomTabBar from '../components/ui/CustomTabBar'

const Tab = createBottomTabNavigator()

const TabNavigator = () => {
    return (
        <Tab.Navigator
            screenOptions={{
                headerShown: false,
                tabBarHideOnKeyboard:true,
                tabBarStyle: {
                    position: 'absolute',   // helps content render behind
                    // backgroundColor: 'transparent',
                },
            }}
            tabBar={(props) => <CustomTabBar {...props} />}
        >
            <Tab.Screen name={SCREEN.HOME} component={ui.HomeScreen} />
            <Tab.Screen name={SCREEN.SEARCH} component={ui.SearchScreen} />
            <Tab.Screen name={SCREEN.FAVORITE} component={ui.FavoriteScreen} />
        </Tab.Navigator>
    )
}

export default TabNavigator