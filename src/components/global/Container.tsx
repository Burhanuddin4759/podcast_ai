import React, { FC } from 'react'
import { StyleSheet, ViewStyle } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

interface ContainerProps {
    children: React.ReactNode
    style?: ViewStyle
}

const Container: FC<ContainerProps> = ({
    children,
    style
}) => {
    return (
        <SafeAreaView style={[styles.container, style]}>
            {children}
        </SafeAreaView>
    )
}

export default Container

const styles = StyleSheet.create({
    container: {
        flex: 1,
    }
})