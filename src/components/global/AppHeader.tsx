import { Image, StyleSheet, TouchableOpacity, View } from 'react-native'
import React, { FC } from 'react'
import Logo from '../../assets/icons/logo.png'
import CustomText from './CustomText'
import { RFPercentage, RFValue } from 'react-native-responsive-fontsize'
import { LogoutIcon } from '../../assets/icons/svgs'

interface AppHeaderProps {
    isHome?: boolean
    title?: string
    logout?: () => void
}

const AppHeader: FC<AppHeaderProps> = ({
    isHome = false,
    logout,
    title
}) => {
    return (
        <View style={styles.row}>
            {
                isHome
                    ?
                    <Image
                        source={Logo}
                        style={styles.logo}
                        resizeMode='contain'
                        accessibilityLabel='App logo'
                    />
                    :
                    <CustomText
                        text={title}
                        fontSize={RFValue(13)}
                    />
            }

            {
                isHome
                    ?
                    <TouchableOpacity style={{ zIndex: 999 }} onPress={logout}>
                        <LogoutIcon color={'#fff'} width={RFValue(20)} height={RFValue(20)} />
                    </TouchableOpacity>
                    :
                    <Image
                        source={Logo}
                        style={styles.logo}
                        resizeMode='contain'
                        accessibilityLabel="App logo"
                    />
            }
        </View>
    )
}

export default AppHeader

const LOGO_SIZE = RFValue(100)

const styles = StyleSheet.create({
    row: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: RFPercentage(1)
    },
    logo: {
        width: LOGO_SIZE,
        height: RFValue(50),
    }
})