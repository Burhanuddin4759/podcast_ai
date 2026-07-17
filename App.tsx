import { SafeAreaProvider } from 'react-native-safe-area-context'
import AppStack from './src/navigation/AppStack'
import { View } from 'react-native'

const App = () => {
  return (
    <SafeAreaProvider>
      <AppStack />
    </SafeAreaProvider>
  )
}

export default App
