import { SafeAreaProvider } from 'react-native-safe-area-context'
import AppStack from './src/navigation/AppStack'
import { ApolloProvider } from '@apollo/client/react'
import { client } from './src/graphQL/client'

const App = () => {
  return (
    <ApolloProvider client={client}>
      <SafeAreaProvider>
        <AppStack />
      </SafeAreaProvider>
    </ApolloProvider>
  )
}

export default App
