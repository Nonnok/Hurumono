import { useEffect, useState } from 'react';
import {
  View,
  Text,
  Button,
  TextInput,
  FlatList,
  StyleSheet
} from 'react-native';
import {
  createShop,
  deleteShop,
  fetchShops,
  type Shop,
} from '@hurumono/api';
import { useAuth } from '@contexts/AuthContext';
import { typography } from '@theme/typography';
import { confirm } from '@utils/confirm';

function ShopsScreen(): React.JSX.Element {
  const { user } = useAuth();
  const [ shops, setShops ] = useState<Shop[]>([]);
  const [ name, setName ] = useState('');
  const [ keyword, setKeyword ] = useState('');
  const [ loading, setLoading ] = useState(false);
  const [ refreshing, setRefreshing ] = useState(false);

  const loadShops = () =>
    fetchShops()
      .then(setShops)
      .catch((e) => console.error('fetchShops error:', e));

  useEffect(() => {
    loadShops();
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
      const data = await createShop(trimmedName);

      setName('');
      setShops((prev) => [data, ...prev]);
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
      if (data.length > 0) setShops((prev) => prev.filter((shop) => shop.id !== id));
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

  const handleRefresh = async () => {
    setRefreshing(true);
    try {
      await loadShops();
    } finally {
      setRefreshing(false);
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

      <Text>店舗名で絞り込み</Text>
        <View style={styles.form}>
        <TextInput
          placeholder="店舗名"
          value={keyword}
          onChangeText={setKeyword}
          style={styles.input}
        />
      </View>

      <FlatList
        data={filteredShops}
        refreshing={refreshing}
        onRefresh={handleRefresh}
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

export default ShopsScreen;
