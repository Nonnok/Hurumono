// Module
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

// Screen
import HomeScreen from '@screens/HomeScreen';
import WorksScreen from '@screens/WorksScreen';
import LoginScreen from '@screens/LoginScreen';
import { RootStackParamList } from '@navigation/types';

// Context
import {
  AuthProvider,
  useAuth
} from '@contexts/AuthContext';

const Stack = createNativeStackNavigator<RootStackParamList>();

function AppNavigator() {
  const { session, loading } = useAuth();

  if ( loading ) return null;

  return (
    <NavigationContainer>
      <Stack.Navigator>
        { session ? (
          <>
            <Stack.Screen
              name='Home'
              component={HomeScreen}
            />
            <Stack.Screen
              name='Works'
              component={WorksScreen}
            />
          </>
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
