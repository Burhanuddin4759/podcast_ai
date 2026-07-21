import { ScrollView, StyleSheet } from 'react-native'
import { FC } from 'react'
import Container from '../../components/global/Container'
import { SCREEN } from '../../constants/enums'
import AppHeader from '../../components/global/AppHeader'
import { resetAndNavigate } from '../../utils/NavigationUtils'
import LottieView from 'lottie-react-native'
import { RFPercentage, RFValue } from 'react-native-responsive-fontsize'
import AIPickup from '../../components/ui/home/AIPickup'
import PodcastList from '../../components/ui/home/PodcastList'
import { dummyPodcasts } from '../../data/dummy'
import { BOTTOM_TAB_HEIGHT } from '../../constants/constants'
import Storage from '../../store/storage'
import { usePlayerStore } from '../../store/usePlayerStore'
import { useQuery } from '@apollo/client/react'
import { GET_TRENDING_AND_TOPPICKS } from '../../graphQL/queries'
import { useFavoriteStore } from '../../store/useFavoriteStore'

const HomeScreen: FC = () => {

  const { user } = usePlayerStore()

  const { data, loading, error } = useQuery(GET_TRENDING_AND_TOPPICKS, {
    variables: { userId: user?.id }
  })

  const handleLogout = async () => {
    await Storage.clearAll()
    await Storage.clearAll();
    
    // Optional: Reset Zustand stores explicitly
    usePlayerStore.getState().resetPlayer();
    usePlayerStore.setState({ user: null });
    useFavoriteStore.setState({ favoritePodcasts: [] });
    resetAndNavigate(SCREEN.SIGNIN)
  }

  return (
    <Container>
      <AppHeader
        isHome={true}
        logout={handleLogout}
      />
      <ScrollView
        style={{ flex: 1, zIndex: 2 }}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >

        <AIPickup />

        <PodcastList
          title={'Top Picks'}
          data={data?.topPicks || dummyPodcasts}
        />

        <PodcastList
          title={'Trending'}
          data={data?.trending || dummyPodcasts.slice().reverse()}
        />

        <PodcastList
          title={'Recommended'}
          data={data?.topPicks.slice().reverse() || dummyPodcasts}
        />

        <PodcastList
          title={'Reverse Trending'}
          data={data?.trending.slice().reverse() || dummyPodcasts}
        />

      </ScrollView>

      <LottieView
        source={require('../../assets/animation/music.json')}
        autoPlay
        loop
        enableMergePathsAndroidForKitKatAndAbove
        hardwareAccelerationAndroid
        style={styles.lottie}
      />


    </Container>
  )
}

export default HomeScreen

const styles = StyleSheet.create({
  contentContainer: {
    paddingTop: RFPercentage(1),
    paddingBottom: BOTTOM_TAB_HEIGHT,
    gap: 15
  },
  lottie: {
    position: 'absolute',
    top: 0,
    right: 0,
    width: RFValue(200),
    height: RFValue(200),
    zIndex: 1,
    opacity: 1
  }
})