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
  type Work,
} from '@hurumono/api';
import { useAuth } from '@contexts/AuthContext';
import { colors } from '@theme/colors';
import { typography } from '@theme/typography';

function WorksScreen(): React.JSX.Element {
  const { user } = useAuth();
  const [ works, setWorks ] = useState<Work[]>([]);
  const [ title, setTitle ] = useState('');
  const [ loading, setLoading ] = useState(false);

  const loadWorks = async () => {
    try {
      const data = await fetchWorks();
      setWorks(data);
    } catch (e) {
      console.error('fetchWorks error:', e);
    }
  };

  useEffect(() => {
    fetchWorks()
      .then(setWorks)
      .catch((e) => console.error('fetchWorks error:', e));
  }, []);

  const handleCreate = async () => {
    if (!title.trim()) return;

    if (!user) {
      console.error('ログインしていません');
      return;
    }

    try {
      setLoading(true);
      await createWork({ title });

      setTitle('');
      await loadWorks();
    } catch (e) {
      console.error('createWork error:', e);
    } finally {
      setLoading(false);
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

      <FlatList
        data={works}
        keyExtractor={(item: Work) => item.id}
        renderItem={({ item }: { item: Work }) => (
          <View style={typography.listItem}>
            <Text style={typography.listItemTitle}>{item.title}</Text>
          </View>
        )}
        ListEmptyComponent={<Text>まだ作品が登録されていません</Text>}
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
