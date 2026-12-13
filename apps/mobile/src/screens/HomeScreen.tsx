import { useEffect, useState } from 'react';
import {
  View,
  Text,
  Button,
  TextInput,
  FlatList,
  StyleSheet
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import {
  createShop,
  fetchShops,
  type Shop,
} from '@hurumono/api';
import { useAuth } from '@contexts/AuthContext';
import { RootStackParamList } from '@navigation/types';

function HomeScreen(): React.JSX.Element {
  const { user } = useAuth();
  const [ shops, setShops ] = useState<Shop[]>([]);
  const [ name, setName ] = useState('');
  const [ loading, setLoading ] = useState(false);
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  const loadShops = async() => {
    try {
      const data = await fetchShops();
      setShops(data);
    } catch (e) {
      console.error('fetchShops error:', e);
    }
  };

  useEffect(() => {
    fetchShops()
      .then(setShops)
      .catch((e) => console.error('fetchShops error:', e));
  }, []);

  const handleCreate = async() => {
    if (!name.trim()) return;

    if (!user) {
      console.error('ログインしていません');
      return;
    }

    try {
      setLoading(true);
      await createShop(name);

      setName('');
      await loadShops();
    } catch (e) {
      console.error('createShop error:', e);
    } finally {
      setLoading(false);
    }
  };


  return (
    <View style={styles.container}>
      <Text>店舗一覧</Text>

      <View style={styles.form}>
        <TextInput
          placeholder="店舗名"
          value={name}
          onChangeText={setName}
          style={styles.input}
        />
        <Button
          title={loading ? '登録中…' : '登録'}
          onPress={handleCreate}
          disabled={loading}
        />
      </View>

      <View>
        <Button
          title='作品一覧へ'
          onPress={() => navigation.navigate('Works')}
        />
      </View>

      <FlatList
        data={shops}
        keyExtractor={(item: Shop) => item.id}
        renderItem={({ item }: { item: Shop }) => (
          <View style={styles.shopItem}>
            <Text style={styles.shopName}>{item.name}</Text>
          </View>
        )}
        ListEmptyComponent={<Text>まだ店舗が登録されていません</Text>}
      />
    </View>

  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    paddingTop: 60,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  form: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 20,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    borderRadius: 8,
  },
  shopItem: {
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  shopName: {
    fontSize: 16,
  },
});

export default HomeScreen;
