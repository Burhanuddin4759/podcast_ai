import { FlatList, StyleSheet, View } from 'react-native'
import { FC } from 'react'
import Container from '../../components/global/Container'
import AppHeader from '../../components/global/AppHeader'
import { usePlayerStore } from '../../store/usePlayerStore'
import { useQuery } from '@apollo/client/react'
import { GET_USER_FAVOURITE } from '../../graphQL/queries'
import CustomText from '../../components/global/CustomText'
import { Fonts } from '../../constants/enums'
import PodcastItem from '../../components/ui/search/PodcastItem'
import { screenHeight } from '../../constants/scaling'

const FavoriteScreen: FC = () => {
  const { user } = usePlayerStore();
  const { data, loading, error } = useQuery(GET_USER_FAVOURITE, {
    variables: { userId: user?.id },
    skip: !user?.id
  });

  const favoritePodcasts = data?.user?.favoritePodcasts || []

  return (
    <Container>
      <AppHeader
        title='Favorite'
      />
      {
        loading || error
          ?
          <View style={styles.emptyContainer}>
            <CustomText
              text={loading ? 'Loading...' : error?.message}
              color={loading ? '#fff' : 'red'}
            />
          </View>
          :
          <FlatList
            data={favoritePodcasts}
            renderItem={({ item }) => <PodcastItem item={item} />}
            keyExtractor={item => item.id}
            showsVerticalScrollIndicator={false}
            ListEmptyComponent={
              <View style={styles.emptyContainer}>
                <CustomText
                  text='No Favorite Podcasts found!'
                  fontFamily={Fonts.Medium}
                />
              </View>
            }

          />
      }

    </Container >
  )
}

export default FavoriteScreen

const styles = StyleSheet.create({
  emptyContainer: {
    height: screenHeight * 0.75,
    justifyContent: 'center',
    alignItems: 'center',
    opacity: 0.5
  }
})