import { StyleSheet, Text, View } from 'react-native'
import React, { FC } from 'react'
import CustomText from './CustomText'
import { Colors } from '../../constants/enums'

interface AuthLinkProps {
    leftText: string
    rightText: string
    onPress: () => void
}

const AuthLink: FC<AuthLinkProps> = ({
    onPress,
    rightText,
    leftText
}) => {
    return (
        <View style={styles.txtContainer}>
            <CustomText
                text={leftText}
            />
            <CustomText
                text={rightText}
                color={Colors.primary}
                onPress={onPress}
            />
        </View>
    )
}

export default AuthLink

const styles = StyleSheet.create({
    txtContainer: {
        alignSelf: 'center',
        gap: 10,
        flexDirection: 'row',
        alignItems: 'center'
    }
})