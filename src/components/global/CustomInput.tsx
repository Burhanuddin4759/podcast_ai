import { KeyboardTypeOptions, StyleSheet, Text, TextInput, TextInputProps, View, ViewStyle } from 'react-native'
import React, { FC } from 'react'
import { RFPercentage, RFValue } from 'react-native-responsive-fontsize'
import { Colors } from '../../constants/enums'

interface CustomInputProps {
    value: string
    onChangeText: (text: any) => void
    holder: string
    style?: ViewStyle
    keyboardType?: KeyboardTypeOptions
    secureText?: boolean
    placeholderTextColor?: string
}

const CustomInput: FC<CustomInputProps> = ({
    holder,
    onChangeText,
    value,
    style,
    keyboardType,
    secureText,
    placeholderTextColor
}) => {
    return (
        <TextInput
            secureTextEntry={secureText}
            placeholder={holder}
            placeholderTextColor={placeholderTextColor ?? Colors.inactive}
            value={value}
            onChangeText={onChangeText}
            style={[styles.input, style]}
            keyboardType={keyboardType}
            autoCapitalize="none"
            allowFontScaling={false}
        />
    )
}

export default CustomInput

const styles = StyleSheet.create({
    input: {
        padding: '3%',
        paddingVertical: '4%',
        borderRadius: 8,
        marginBottom: RFPercentage(2),
        color: Colors.text,
        backgroundColor: 'rgb(255,255,255,0.1)'
    }
})