import { StyleSheet, Text, View } from 'react-native'
import React, { FC } from 'react'
import CustomText from '../../global/CustomText'
import { Podcast } from '../../../types/graphql'

interface PodcastItemProps {
    item: Podcast
}

const PodcastItem: FC<PodcastItemProps> = ({ item }) => {
    return (
        <View>
            <CustomText
                text={item.title}
            />
        </View>
    )
}

export default PodcastItem

const styles = StyleSheet.create({})