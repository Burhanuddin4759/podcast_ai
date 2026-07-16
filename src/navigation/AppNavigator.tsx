import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import { SCREEN } from '../constants/enums'
import * as ui from '../screens/index'


const Stack = createNativeStackNavigator()

const AppNavigator = () => {
  return (
    <Stack.Navigator>
        <Stack.Screen name={SCREEN.REGISTER} component={ui.RegisterScreen} />
        <Stack.Screen name={SCREEN.SIGNIN} component={ui.SigninScreen} />
    </Stack.Navigator>
  )
}

export default AppNavigator

const styles = StyleSheet.create({})