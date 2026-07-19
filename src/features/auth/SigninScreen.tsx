import { Image, StyleSheet, Text, ToastAndroid, View } from 'react-native'
import React, { FC, useState } from 'react'
import Container from '../../components/global/Container'
import Logo from '../../assets/icons/logo.png'
import { screenWidth } from '../../constants/scaling'
import CustomText from '../../components/global/CustomText'
import CustomInput from '../../components/global/CustomInput'
import CustomButton from '../../components/global/CustomButton'
import AuthLink from '../../components/global/AuthLink'
import { navigate, resetAndNavigate } from '../../utils/NavigationUtils'
import { SCREEN } from '../../constants/enums'
import { RFPercentage, RFValue } from 'react-native-responsive-fontsize'
import { useMutation } from '@apollo/client/react'
import { LoginData, LoginVars } from '../../types/graphql'
import { LOGIN_MUTATION } from '../../graphQL/queries'
import Storage from '../../store/storage'
import { usePlayerStore } from '../../store/usePlayerStore'

const SigninScreen: FC = () => {

  const {setUser} = usePlayerStore()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const [login, { loading, error }] = useMutation<LoginData, LoginVars>(LOGIN_MUTATION)

  const handleLogin = async () => {
    if (!email && !password) {
      ToastAndroid.show('Please enter credentials', ToastAndroid.SHORT)
      return
    }
    try {
      const { data } = await login({ variables: { email, password } })
      const token = data?.authenticateUserWithPassword.sessionToken
      if (token) {
        Storage.setItem('token', data?.authenticateUserWithPassword?.sessionToken)
        setUser(data.authenticateUserWithPassword.item)
        resetAndNavigate(SCREEN.TABS)
      }
      else {
        // if (data?.authenticateUserWithPassword.__typename === 'UserAuthenticationWithPasswordFailure') {
        ToastAndroid.show(data?.authenticateUserWithPassword.__typename as string, ToastAndroid.SHORT)
        // }
      }
    } catch (err: any) {
      console.log('error', err)
      ToastAndroid.show(error?.message as string, ToastAndroid.SHORT)
      // ToastAndroid.show(err?.message as string, ToastAndroid.SHORT)
    }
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
          title={loading ? 'Logining...' : 'Login'}
          onPress={handleLogin}
          disabled={loading}
        />

        <CustomText
          text={error?.message}
          color='red'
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