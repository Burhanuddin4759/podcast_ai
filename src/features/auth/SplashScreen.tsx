import { Image, StyleSheet, View } from 'react-native'
import React, { FC, useEffect } from 'react'
import Container from '../../components/global/Container'
import Logo from '../../assets/icons/logo.png'
import { screenWidth } from '../../constants/scaling'
import { navigate } from '../../utils/NavigationUtils'
import { SCREEN } from '../../constants/enums'

const SplashScreen: FC = () => {

  useEffect(() => {
    setTimeout(() => {
      navigate(SCREEN.SIGNIN)
    }, 2000)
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