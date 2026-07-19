import { FlatList, StyleSheet, View } from 'react-native'
import React, { FC, useCallback } from 'react'
import PodcastListItem from './PodcastListItem';
import CustomText from '../../global/CustomText';
import { RFPercentage, RFValue } from 'react-native-responsive-fontsize';
import { Fonts } from '../../../constants/enums';
import { Podcast } from '../../../types/graphql';

interface PodcastListProps {
    title: string;
    data: any[];
}

const ITEM_WIDTH = RFValue(120)
const ITEM_GAP = 10

const PodcastList: FC<PodcastListProps> = ({
    data,
    title,
}) => {

    const renderItem = useCallback(({ item }: { item: Podcast }) => (
        <PodcastListItem item={item} />
    ), [])

    const getItemLayout = useCallback((_: unknown, index: number) => ({
        length: ITEM_WIDTH,
        offset: (ITEM_WIDTH + ITEM_GAP) * index,
        index
    }), [])

    return (
        <View>
            <CustomText
                text={title}
                style={styles.title}
                fontSize={RFValue(14)}
            />
            <FlatList
                data={data}
                horizontal
                keyExtractor={item => item.id}
                contentContainerStyle={styles.container}
                // renderItem={({ item }) => (<PodcastListItem item={item} />)}
                showsHorizontalScrollIndicator={false}
                renderItem={renderItem}
                getItemLayout={getItemLayout}
                removeClippedSubviews
                initialNumToRender={6}
                maxToRenderPerBatch={6}
                windowSize={3}
                ListEmptyComponent={
                    <View style={styles.emptyContainer}>
                        <CustomText
                        text='There are no data!'
                        fontFamily={Fonts.Medium}
                        />
                    </View>
                }
            />
        </View>

    )
}

export default PodcastList

const styles = StyleSheet.create({
    container: {
        // gap:4
        paddingLeft: RFPercentage(2),
        gap: 10
    },
    title: {
        paddingLeft: RFPercentage(2),
        marginBottom: RFPercentage(1)
    },
    emptyContainer:{
        height:RFValue(100),
        justifyContent:'center',
        alignItems:'center',
        opacity:0.5
    }
})