import { Image, StyleSheet, View } from 'react-native'
import React, { FC, useEffect } from 'react'
import Container from '../../components/global/Container'
import Logo from '../../assets/icons/logo.png'
import { screenWidth } from '../../constants/scaling'
import { navigate, resetAndNavigate } from '../../utils/NavigationUtils'
import { SCREEN } from '../../constants/enums'
import Storage from '../../store/storage'

const SplashScreen: FC = () => {

  useEffect(() => {
    const timeoutId = setTimeout(async () => {
      const token = await Storage.getItem('token')
      if (!token) {
        resetAndNavigate(SCREEN.SIGNIN)
      } else {
        resetAndNavigate(SCREEN.TABS)
      }
    }, 2000);

    return () => clearTimeout(timeoutId)
  }, [])

  return (
    <Container style={styles.container}>
      <Image
        source={Logo}
        fadeDuration={500}
        style={styles.logo}
      />
    </Container>
  )
}

export default SplashScreen

const styles = StyleSheet.create({
  container: {
    // flex:1,
    justifyContent: 'center',
    alignItems: 'center'
  },
  logo: {
    width: screenWidth / 2,
    height: screenWidth / 2,
    resizeMode: 'contain'
  }
})