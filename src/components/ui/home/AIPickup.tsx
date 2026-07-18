import { Image, Pressable, StyleSheet, TouchableOpacity, View } from 'react-native'
import React, { FC } from 'react'
import CustomText from '../../global/CustomText'
import { RFPercentage, RFValue } from 'react-native-responsive-fontsize'
import { Colors, Fonts } from '../../../constants/enums'

interface AIPickupProps {

}

const AIPickup: FC<AIPickupProps> = () => {
    return (
        <View style={styles.row}>
            <View style={styles.section}>
                <CustomText
                    text={`Let Podcast AI Pick Best for${'\n'}You!`}
                    fontSize={RFValue(15)}
                    fontFamily={Fonts.Medium}
                    color='#fff'
                />
                <TouchableOpacity style={styles.btn}>
                    <CustomText
                        text='Lets Go'
                    />
                </TouchableOpacity>
            </View>
            <View style={styles.section2}>
                <Pressable
                    style={styles.img}
                >
                    <Image
                        source={require('../../../assets/icons/profile.jpeg')}
                        style={styles.img}
                        resizeMode='cover'
                    />
                </Pressable>
            </View>
        </View>
    )
}

export default AIPickup

const styles = StyleSheet.create({
    row: {
        paddingHorizontal: RFPercentage(1),
        height: RFValue(120),
        flexDirection: 'row',
        gap: 12
    },
    section: {
        flex: 1,
        justifyContent: 'space-between',
    },
    btn: {
        justifyContent: 'center',
        alignItems: 'center',
        padding: RFPercentage(1.5),
        borderRadius: 8,
        backgroundColor: Colors.backgroundLight
    },
    section2: {
        flex: 1,
        overflow: 'hidden'
    },
    img: {
        width: '100%',
        height: '100%',
        borderRadius: 8,
        overflow: 'hidden'
    }
})