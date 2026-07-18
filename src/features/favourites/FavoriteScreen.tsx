import { StyleSheet } from 'react-native'
import { FC } from 'react'
import Container from '../../components/global/Container'
import AppHeader from '../../components/global/AppHeader'

const FavoriteScreen: FC = () => {
  return (
    <Container>
      <AppHeader
        title='Favorite'
      />
    </Container>
  )
}

export default FavoriteScreen

const styles = StyleSheet.create({})