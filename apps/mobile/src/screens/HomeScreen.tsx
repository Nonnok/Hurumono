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
import { RootStackParamList } from '@navigation/types';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import {
  createShop,
  deleteShop,
  fetchShops,
  type Shop,
} from '@hurumono/api';
import { useAuth } from '@contexts/AuthContext';
import { typography } from '@theme/typography';
import { confirm } from '@utils/confirm';

function HomeScreen(): React.JSX.Element {
  const { user } = useAuth();
  const [ shops, setShops ] = useState<Shop[]>([]);
  const [ name, setName ] = useState('');
  const [ keyword, setKeyword ] = useState('');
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
    const trimmedName = name.trim();
    if (!trimmedName ||  loading) return;

    if (!user) {
      console.error('ログインしていません');
      return;
    }

    try {
      setLoading(true);
      await createShop(trimmedName);

      setName('');
      await loadShops();
    } catch (e) {
      console.error('createShop error:', e);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (loading) return;

    try {
      setLoading(true);

      const data = await deleteShop(id);
      console.log('deleted shop:', data);
      await loadShops();
    } catch (e) {
      console.error('deleteShop error:', e);
    } finally {
      setLoading(false);
    }
  };

  const formattedKeywords = keyword.toLocaleLowerCase().trim();

  const filteredShops = shops.filter((shop) => {
    const shopName = shop.name.toLowerCase().trim();
    return shopName.includes(formattedKeywords);
  });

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

      <Text>作品名で絞り込み</Text>
        <View style={styles.form}>
        <TextInput
          placeholder="作品名"
          value={keyword}
          onChangeText={setKeyword}
          style={styles.input}
        />
      </View>

      <View>
        <Button
          title='作品一覧へ'
          onPress={() => navigation.navigate('Works')}
        />
      </View>

      <FlatList
        data={filteredShops}
        keyExtractor={(item: Shop) => item.id}
        renderItem={({ item }: { item: Shop }) => (
          <View style={typography.listItem}>
            <Text style={typography.listItemTitle}>{item.name}</Text>
            <Button
              title='削除'
              onPress={() => confirm({
                title: '確認',
                message: `削除したら戻せません。\n「${item.name}」を削除しますか？`,
                okLabel: '削除する',
                onOk: () => handleDelete(item.id),
              })}
            />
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
});

export default HomeScreen;
