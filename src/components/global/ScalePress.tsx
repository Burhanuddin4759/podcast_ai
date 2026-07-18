import { Animated, Pressable, StyleSheet, ViewStyle } from 'react-native'
import React, { FC, useRef } from 'react'

interface ScalePressProps {
    onPress: () => void;
    children: React.ReactNode;
    style?: ViewStyle;
}

const ScalePress: FC<ScalePressProps> = ({
    children,
    onPress,
    style
}) => {
    const animatedValue = useRef(new Animated.Value(1)).current

    const onPressIn = () => {
        Animated.spring(animatedValue, {
            toValue: 0.95,
            useNativeDriver: true,
            speed: 50,
            bounciness: 4
        }).start()
    }

    const onPressOut = () => {
        Animated.spring(animatedValue, {
            toValue: 1,
            useNativeDriver: true,
            speed: 50,
            bounciness: 4
        }).start()
    }

    return (
        <Pressable
            onPress={onPress}
            onPressIn={onPressIn}
            onPressOut={onPressOut}
        >
            <Animated.View
                style={[style, { transform: [{ scale: animatedValue }] }]}
            >
            {children}
        </Animated.View>
        </Pressable >
    )
}

export default ScalePress

const styles = StyleSheet.create({})