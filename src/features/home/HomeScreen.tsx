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

const HomeScreen: FC = () => {

  const handleLogout = () => {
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
        contentContainerStyle={{ paddingTop: RFPercentage(1), paddingBottom: BOTTOM_TAB_HEIGHT, gap: 10 }}
        showsVerticalScrollIndicator={false}
      >

        <AIPickup />

        <PodcastList
          title={'Top Picks'}
          data={dummyPodcasts}
        />

        <PodcastList
          title={'Trending'}
          data={dummyPodcasts.slice().reverse()}
        />

        <PodcastList
          title={'Recommended'}
          data={dummyPodcasts}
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