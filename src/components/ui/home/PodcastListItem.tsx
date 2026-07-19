import { Image, StyleSheet } from 'react-native'
import React, { FC, memo } from 'react'
import { RFValue } from 'react-native-responsive-fontsize'
import ScalePress from '../../global/ScalePress'
import { usePlayerStore } from '../../../store/usePlayerStore'
import { Podcast } from '../../../types/graphql'

const FALLBACK_IMAGE = 'https://plus.unsplash.com/premium_photo-1664195074951-fe91ec456eed?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8cG9kY2FzdHxlbnwwfHwwfHx8MA%3D%3D'

interface PodcastListItemProps {
    item: Podcast
}

const PodcastListItem: FC<PodcastListItemProps> = memo(({
    item
}) => {

    const currentPlayingPodcast = usePlayerStore(s => s.currentPlayingPodcast)
    const user = usePlayerStore(s => s.user)
    const setCurrentPlayingPodcast = usePlayerStore(s => s.setCurrentPlayingPodcast)
    const resetPlayer = usePlayerStore(s => s.resetPlayer)

    const imgUri = item?.artwork ? item?.artwork : FALLBACK_IMAGE


    const togglePlayPodcast = (item: any) => {
        if (currentPlayingPodcast?.id === item.id) {
            resetPlayer()
        } else {
            resetPlayer()
            setCurrentPlayingPodcast(item)
        }
    }

    return (
        <ScalePress
            onPress={() => togglePlayPodcast(item)}
            style={styles.item}
        >
            <Image
                source={{ uri: imgUri }}
                style={styles.img}
                resizeMode='cover'
                fadeDuration={500}
            />
        </ScalePress>
    )
})

export default PodcastListItem

const styles = StyleSheet.create({
    item: {
        height: RFValue(124),
        width: RFValue(120),
        borderRadius: 8,
        overflow: 'hidden'
    },
    img: {
        height: '100%',
        width: '100%'
    }
})