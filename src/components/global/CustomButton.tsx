import { Pressable, StyleSheet, ViewStyle } from 'react-native'
import React, { FC } from 'react'
import { Colors } from '../../constants/enums'
import CustomText from './CustomText'
import { RFPercentage } from 'react-native-responsive-fontsize'

interface CustomButtonProps {
    onPress: () => void
    title: string
    style?: ViewStyle
    textColor?: string
    disabled?: boolean
    loading?: boolean
}

const CustomButton: FC<CustomButtonProps> = ({
    onPress,
    title,
    style,
    disabled,
    loading,
    textColor
}) => {
    return (
        <Pressable
            onPress={onPress}
            disabled={disabled || loading}
            style={({ pressed }) => [
                styles.btn,
                style,
                (disabled || loading) && styles.disabled,
                pressed && !disabled && !loading && styles.pressed,
            ]}
        >
            <CustomText
                text={loading ? 'Loading...' : title}
                color={textColor}
            />
        </Pressable>
    )
}

export default CustomButton

const styles = StyleSheet.create({
    btn: {
        backgroundColor: Colors.primary,
        padding: '4%',
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 8,
        marginBottom: RFPercentage(2)
    },
    disabled: {
        opacity: 0.5,
    },
    pressed: {
        opacity: 0.8,
    },
})