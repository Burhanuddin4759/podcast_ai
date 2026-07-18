// components/CustomTabBar.tsx
import React from 'react'
import { View, Pressable, StyleSheet } from 'react-native'
import { BlurView } from '@sbaiahmed1/react-native-blur'
import { BottomTabBarProps } from '@react-navigation/bottom-tabs'


import { Colors, SCREEN } from '../../constants/enums'
import { BOTTOM_TAB_HEIGHT } from '../../constants/constants'
import {
  HeartFilledIcon, HeartIcon, HomeFilledIcon,
  HomeIcon, SearchFilledIcon, SearchIcon
} from '../../assets/icons/svgs'

const iconMap: Record<string, { filled: any; outline: any }> = {
  [SCREEN.HOME]: { filled: HomeFilledIcon, outline: HomeIcon },
  [SCREEN.SEARCH]: { filled: SearchFilledIcon, outline: SearchIcon },
  [SCREEN.FAVORITE]: { filled: HeartFilledIcon, outline: HeartIcon },
}

const CustomTabBar = ({ state, descriptors, navigation }: BottomTabBarProps) => {
  return (
    <View style={styles.wrapper}>
      <BlurView
        style={StyleSheet.absoluteFill}
        blurType='dark'
        overlayColor="rgba(10,10,10,0.35)"
        blurAmount={40}
        reducedTransparencyFallbackColor={Colors.backgroundDark}
      />

      <View style={styles.row}>
        {state.routes.map((route, index) => {
          const { options } = descriptors[route.key]
          const focused = state.index === index
          const icons = iconMap[route.name]
          const IconComponent = focused ? icons?.filled : icons?.outline

          const onPress = () => {
            const event = navigation.emit({
              type: 'tabPress',
              target: route.key,
              canPreventDefault: true,
            })
            if (!focused && !event.defaultPrevented) {
              navigation.navigate(route.name)
            }
          }

          return (
            <Pressable key={route.key} onPress={onPress} style={styles.tabItem}>
              {IconComponent && (
                <IconComponent
                  width={24}
                  height={24}
                  color={focused ? Colors.primary : Colors.inactive}
                />
              )}
            </Pressable>
          )
        })}
      </View>
    </View >
  )
}

export default CustomTabBar

const styles = StyleSheet.create({
  wrapper: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: BOTTOM_TAB_HEIGHT,
    overflow: 'hidden',        // important
    // backgroundColor:Colors.background
  },
  row: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
  },
  tabItem: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
})