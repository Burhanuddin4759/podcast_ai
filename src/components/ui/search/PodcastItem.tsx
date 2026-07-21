import { Image, Pressable, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { FC } from 'react'
import CustomText from '../../global/CustomText'
import { Podcast } from '../../../types/graphql'
import { Colors, SCREEN } from '../../../constants/enums'
import { RFValue } from 'react-native-responsive-fontsize'
import { HeartIcon } from '../../../assets/icons/svgs'
import { usePlayerStore } from '../../../store/usePlayerStore'
import { useFavoriteStore } from '../../../store/useFavoriteStore'
import { useMutation } from '@apollo/client/react'
import { MARK_FAVOURITE, UNMARK_FAVOURITE } from '../../../graphQL/queries'
import { resetAndNavigate } from '../../../utils/NavigationUtils'

interface PodcastItemProps {
    item: Podcast
    onNavigate?: boolean
}

const PodcastItem: FC<PodcastItemProps> = ({ item, onNavigate = false }) => {
    const { currentPlayingPodcast, user, setCurrentPlayingPodcast, resetPlayer } = usePlayerStore()
    const { favoritePodcasts, toggleFavorite } = useFavoriteStore()

    const isFavorite = favoritePodcasts.some(fav => fav.id === item.id);
    const isActive = currentPlayingPodcast?.id === item?.id;

    const [markFavorite] = useMutation(MARK_FAVOURITE)
    const [unMarkFavorite] = useMutation(UNMARK_FAVOURITE)

    const togglePlayPodcast = async () => {
        if (currentPlayingPodcast?.id === item?.id) {
            resetPlayer()
        } else {
            resetPlayer();
            setCurrentPlayingPodcast(item)
        }
    }

    const handleToggleFavorite = async (podcast: any) => {
        if (!user?.id) return;
        
        const isFav = favoritePodcasts.some(fav => fav.id === podcast.id)
        toggleFavorite(podcast);
        try {
            if (isFav) {
                await unMarkFavorite({
                    variables: { userId: user.id, podcastId: podcast.id }
                })
            } else {
                await markFavorite({
                    variables: { userId: user.id, podcastId: podcast.id }
                })
            }
        } catch (error) {
            toggleFavorite(podcast)
        }
    }

    return (
        <Pressable
            onPress={() => {
                togglePlayPodcast()
                if (onNavigate) {
                    resetAndNavigate(SCREEN.TABS)
                }
            }}
            style={styles.item}
        >
            <View style={styles.row}>
                <Image
                    source={{ uri: item?.artwork }}
                    style={styles.img}
                    resizeMode='cover'
                />
                <View style={{ gap: 2 }}>
                    <CustomText
                        text={item?.title}
                        color={isActive ? Colors.primary : Colors.text}
                    />
                    <CustomText
                        text={item?.artist.name}
                        fontSize={12}
                        style={{ opacity: 0.8 }}
                    />
                </View>
            </View>
            <TouchableOpacity onPress={() => handleToggleFavorite(item)}>
                <HeartIcon color={isFavorite ? 'red' : '#fff'} height={22} width={22} />
            </TouchableOpacity>
        </Pressable>
    )
}

export default PodcastItem

const styles = StyleSheet.create({
    item: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: Colors.backgroundLight,
        borderRadius: 8,
        // opacity: 0.8,
        padding: '3%',
    },
    img: {
        height: RFValue(50),
        width: RFValue(50),
        borderRadius: 8
    },
    row: {
        flexDirection: 'row',
        gap: 8,
        alignItems: 'center'
    }
})