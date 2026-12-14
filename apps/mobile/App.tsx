// Module
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

// Screen
import ShopsScreen from '@screens/ShopsScreen';
import WorksScreen from '@screens/WorksScreen';
import LoginScreen from '@screens/LoginScreen';
import { RootStackParamList, RootBottomTabParamList } from '@navigation/types';

import Icon from '@components/ui/Icon';

// Context
import {
  AuthProvider,
  useAuth
} from '@contexts/AuthContext';

const Stack = createNativeStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator<RootBottomTabParamList>();

function AppNavigator() {
  const { session, loading } = useAuth();

  if ( loading ) return null;

  return (
    <NavigationContainer>
      <Stack.Navigator>
        { session ? (
            <Stack.Screen
              name='Main'
              component={MainTabs}
              options={{ headerShown: false }}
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

function MainTabs() {
  return (
    <Tab.Navigator>
      <Tab.Screen
        name='Shops'
        component={ShopsScreen}
        options={{
          title: '店舗',
          tabBarIcon: ({ color, size }) => <Icon name='shop' size={size} color={color} />,
        }}
        />
      <Tab.Screen
        name='Works'
        component={WorksScreen}
        options={{
          title: '作品',
          tabBarIcon: ({ color, size }) => <Icon name='collections' size={size} color={color} />,
        }}
      />
    </Tab.Navigator>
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
