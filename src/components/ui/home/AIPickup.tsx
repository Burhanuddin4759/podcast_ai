import { ActivityIndicator, Image, Pressable, StyleSheet, TouchableOpacity, View } from 'react-native'
import React, { FC, useCallback } from 'react'
import CustomText from '../../global/CustomText'
import { RFPercentage, RFValue } from 'react-native-responsive-fontsize'
import { Colors, Fonts } from '../../../constants/enums'
import { usePlayerStore } from '../../../store/usePlayerStore'
import { useLazyQuery } from '@apollo/client/react'
import { AI_PICK } from '../../../graphQL/queries'

interface AIPickupProps {

}

const DEFAULT_ARTWORK = require('../../../assets/icons/profile.jpeg')

const AIPickup: FC<AIPickupProps> = () => {

    // const { currentPlayingPodcast, user, setCurrentPlayingPodcast, resetPlayer } = usePlayerStore()
    const currentPlayingPodcast = usePlayerStore(s => s.currentPlayingPodcast)
    const user = usePlayerStore(s => s.user)
    const setCurrentPlayingPodcast = usePlayerStore(s => s.setCurrentPlayingPodcast)
    const resetPlayer = usePlayerStore(s => s.resetPlayer)

    const [fetchAI, { data, loading, error, dataState }] = useLazyQuery(AI_PICK, {
        fetchPolicy: 'network-only',
    })

    const handleFetchAI = async () => {
        if (!user?.id) return
        try {
            await fetchAI({ variables: { userId: user.id } })
        } catch { }
    }

    const togglePlayPodcast = async (item: any) => {
        if (currentPlayingPodcast?.id === item?.id) {
            resetPlayer()
        } else {
            resetPlayer();
            setCurrentPlayingPodcast(item)
        }
    }


    const aiPodcast = data?.getRecommendedPodcasts?.[0]

    const onArtworkPress = useCallback(() => {
        if (aiPodcast?.artwork) togglePlayPodcast(aiPodcast)
        else handleFetchAI()
    }, [aiPodcast, togglePlayPodcast, handleFetchAI])

    return (
        <View style={styles.row}>
            <View style={styles.section}>
                <CustomText
                    text={`Let Podcast AI Pick Best for${'\n'}You!`}
                    fontSize={RFValue(15)}
                    fontFamily={Fonts.Medium}
                    color='#fff'
                />
                <TouchableOpacity onPress={handleFetchAI} style={styles.btn}>
                    <CustomText
                        text='Lets Go'
                    />
                </TouchableOpacity>
            </View>
            <View style={styles.section2}>
                <Pressable
                    style={styles.img}
                    disabled={loading}
                    onPress={onArtworkPress}
                >
                    {
                        loading
                            ?
                            <ActivityIndicator
                                size={'small'}
                                color={Colors.primary}
                            />
                            :
                            <Image
                                source={
                                    aiPodcast?.artwork
                                        ? { uri: aiPodcast?.artwork }
                                        : DEFAULT_ARTWORK
                                }
                                style={styles.img}
                                resizeMode='cover'
                            />
                    }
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
        overflow: 'hidden',
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: Colors.inactive
    }
})