import 'react-native-gesture-handler';
import { NavigationContainer } from '@react-navigation/native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import RootNavigation from './scr/navigation';
import { CartProvider } from './scr/context/CartContext';

function App() {
  return (
    <SafeAreaProvider>
      <CartProvider>
        <NavigationContainer>
          <RootNavigation />
        </NavigationContainer>
      </CartProvider>
    </SafeAreaProvider>
  );
}

export default App;