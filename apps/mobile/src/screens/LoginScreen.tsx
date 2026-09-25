import {
  View,
  Text,
  TextInput,
  Button,
  StyleSheet
} from 'react-native';
import { useState } from 'react';
import * as Linking from 'expo-linking';

import {
  signInWithEmail,
  signInWithTestAccount,
} from '@hurumono/api';


export default function Index() {
  const [ email, setEmail ] = useState('');
  const [ sent, setSent ] = useState(false);

  const handleLogin = async () => {
    try {
      const redirectTo = Linking.createURL('/');
      console.log('redirect URL: ', redirectTo);
      await signInWithEmail(email, redirectTo);
      setSent(true);
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <View style={styles.container}>
      { __DEV__ && (
          <Button
            title="[開発用]テストアカウントでログイン"
            onPress = {signInWithTestAccount}
          />
      )}

      { sent
        ? (
          <Text>
            メールを送信しました。届いたリングをタップしてください。
          </Text>
        )
        : (
          <>
            <TextInput
              placeholder="email"
              value={email}
              onChangeText={setEmail}
              autoCapitalize="none"
              keyboardType="email-address"
              style={styles.email}
            />
            <Button title="send login link" onPress={handleLogin} />
          </>
        )
      }
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  email: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    width: '90%',
    borderRadius: 8,
  },
});
