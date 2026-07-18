import { Image, StyleSheet, Text, ToastAndroid, View } from 'react-native'
import React, { FC, useState } from 'react'
import Container from '../../components/global/Container'
import Logo from '../../assets/icons/logo.png'
import { screenWidth } from '../../constants/scaling'
import CustomText from '../../components/global/CustomText'
import CustomInput from '../../components/global/CustomInput'
import CustomButton from '../../components/global/CustomButton'
import AuthLink from '../../components/global/AuthLink'
import { navigate, replace } from '../../utils/NavigationUtils'
import { SCREEN } from '../../constants/enums'
import { RFPercentage, RFValue } from 'react-native-responsive-fontsize'

const SigninScreen: FC = () => {

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const handleLogin = () => {
    // if (!email && !password) {
    //   ToastAndroid.show('Please enter credentials', ToastAndroid.SHORT)
    //   return
    // }
    replace(SCREEN.TABS)
  }

  return (
    <Container>
      <Image
        source={Logo}
        style={styles.logo}
        resizeMode='contain'
      />

      <View>
        <CustomText
          text='Login'
          style={styles.title}
          fontSize={RFValue(14)}
        />
        <CustomInput
          holder='Email'
          value={email}
          onChangeText={setEmail}
          keyboardType='email-address'
        />
        <CustomInput
          holder='Password'
          value={password}
          onChangeText={setPassword}
          keyboardType='default'
          secureText={true}
        />
        <CustomButton
          title='Login'
          onPress={handleLogin}
        />

        <AuthLink
          leftText='Dont have an account?'
          rightText='Signup'
          onPress={() => navigate(SCREEN.REGISTER)}
        />
      </View>
    </Container>
  )
}

export default SigninScreen

const styles = StyleSheet.create({
  logo: {
    width: screenWidth / 2,
    height: screenWidth / 3,
    alignSelf: 'center',
  },
  title: {
    textAlign: 'center',
    marginBottom: RFPercentage(2)
  }
})