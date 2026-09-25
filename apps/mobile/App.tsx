// Module
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

// Screen
import HomeScreen from '@screens/HomeScreen';
import LoginScreen from '@screens/LoginScreen';

// Context
import {
  AuthProvider,
  useAuth
} from '@contexts/AuthContext';


type RootStackParamList = {
  Home: undefined;
  Login: undefined;
}

const Stack = createNativeStackNavigator<RootStackParamList>();

function AppNavigator() {
  const { session, loading } = useAuth();

  if ( loading ) return null;

  return (
    <NavigationContainer>
      <Stack.Navigator>
        { session ? (
            <Stack.Screen
              name='Home'
              component={HomeScreen}
            />
          ) : (
            <Stack.Screen
              name='Login'
              component={LoginScreen}
            />
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <AuthProvider>
        <AppNavigator />
      </AuthProvider>
    </SafeAreaProvider>
  );
}
