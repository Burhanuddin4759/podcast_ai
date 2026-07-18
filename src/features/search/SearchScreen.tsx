import { FC } from 'react'
import { StyleSheet, Text, View } from 'react-native'
import Container from '../../components/global/Container'
import AppHeader from '../../components/global/AppHeader'

const SearchScreen:FC = () => {
  return (
    <Container>
      <AppHeader
      title='Search'
      />
    </Container>
  )
}

export default SearchScreen

const styles = StyleSheet.create({})