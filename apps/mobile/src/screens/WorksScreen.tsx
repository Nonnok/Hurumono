import { useEffect, useState } from 'react';
import {
  View,
  Text,
  Button,
  TextInput,
  FlatList,
  StyleSheet,
} from 'react-native';
import {
  createWork,
  fetchWorks,
  deleteWork,
  type Work,
} from '@hurumono/api';
import { useAuth } from '@contexts/AuthContext';
import { colors } from '@theme/colors';
import { typography } from '@theme/typography';
import { confirm } from '@utils/confirm';

function WorksScreen(): React.JSX.Element {
  const { user } = useAuth();
  const [ works, setWorks ] = useState<Work[]>([]);
  const [ title, setTitle ] = useState('');
  const [ keyword, setKeyword ] = useState('');
  const [ loading, setLoading ] = useState(false);
  const [ refreshing, setRefreshing ] = useState(false);

  const loadWorks = () =>
    fetchWorks()
      .then(setWorks)
      .catch((e) => console.error('fetchWorks error:', e));

  useEffect(() => {
    loadWorks();
  }, []);

  const handleCreate = async () => {
    const trimmedTitle = title.trim();
    if (!trimmedTitle || loading) return;

    if (!user) {
      console.error('ログインしていません');
      return;
    }

    try {
      setLoading(true);
      const data = await createWork({ title: trimmedTitle });

      setTitle('');
      setWorks((prev) => [data, ...prev]);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (loading) return;

    try {
      setLoading(true);
      const data = await deleteWork(id);
      if (data.length > 0) setWorks((prev) => prev.filter((work) => work.id !== id));
    } catch (e) {
      console.error('deleteWork error:', e);
    } finally {
      setLoading(false);
    }
  };

  const formattedKeywords = keyword.toLowerCase().trim();

  const filteredWorks = works.filter((work) => {
    const workTitle = work.title.toLowerCase().trim();
    return workTitle.includes(formattedKeywords);
  });

  const handleRefresh = async () => {
    setRefreshing(true);
    try {
      await loadWorks();
    } catch (e) {
      console.error('refreshShop error:', e);
    } finally {
      setRefreshing(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text>作品一覧</Text>

      <View style={styles.form}>
        <TextInput
          placeholder="作品名"
          value={title}
          onChangeText={setTitle}
          style={styles.input}
        />
        <Button
          title={loading ? '登録中' : '登録'}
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

      <FlatList
        data={filteredWorks}
        refreshing={refreshing}
        onRefresh={handleRefresh}
        keyExtractor={(item: Work) => item.id}
        renderItem={({ item }: { item: Work }) => (
          <View style={typography.listItem}>
            <Text style={typography.listItemTitle}>{item.title}</Text>
            <Button
              title='削除'
              onPress={() => confirm({
                title: '確認',
                message: `削除したら戻せません。\n「${item.title}」を削除しますか？`,
                okLabel: '削除する',
                onOk: () => handleDelete(item.id)
              })}
            />
          </View>
        )}
        ListEmptyComponent={
          works.length > 0
            ? <Text>「{keyword}」は登録されていません</Text>
            : <Text>まだ作品が登録されていません</Text>
        }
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
  form: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 20,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 10,
    borderRadius: 8,
  },
});

export default WorksScreen;
