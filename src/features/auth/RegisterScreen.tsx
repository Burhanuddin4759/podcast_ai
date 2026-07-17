import { Image, StyleSheet, ToastAndroid, View } from 'react-native'
import React, { FC, useState } from 'react'
import Container from '../../components/global/Container'
import Logo from '../../assets/icons/logo.png'
import { screenWidth } from '../../constants/scaling'
import CustomText from '../../components/global/CustomText'
import CustomInput from '../../components/global/CustomInput'
import CustomButton from '../../components/global/CustomButton'
import AuthLink from '../../components/global/AuthLink'
import { navigate } from '../../utils/NavigationUtils'
import { SCREEN } from '../../constants/enums'
import { RFPercentage, RFValue } from 'react-native-responsive-fontsize'

const RegisterScreen: FC = () => {

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const handleRegister = () => {
    if (!name && !email && !password) {
      ToastAndroid.show('Please fill in all fields', ToastAndroid.SHORT)
      return;
    }
    ToastAndroid.show('Registered Succesfully', ToastAndroid.SHORT)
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
          text='Register'
          style={styles.title}
          fontSize={RFValue(14)}
        />
        <CustomInput
          holder='Name'
          value={name}
          onChangeText={setName}
          keyboardType='default'
        />
        <CustomInput
          holder='Email'
          value={email}
          onChangeText={setEmail}
          keyboardType='default'
        />
        <CustomInput
          holder='Password'
          value={password}
          onChangeText={setPassword}
          keyboardType='default'
          secureText={true}
        />
        <CustomButton
          title='Register'
          onPress={handleRegister}
        />

        <AuthLink
          leftText='Already have an account?'
          rightText='Signin'
          onPress={() => navigate(SCREEN.SIGNIN)}
        />
      </View>
    </Container>
  )
}

export default RegisterScreen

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