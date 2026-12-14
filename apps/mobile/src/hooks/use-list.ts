import { useCallback, useEffect, useState } from 'react';


export function useList<T extends { id: string }>(
  fetcher: () => Promise<T[]>,
  deleteItem: (id: string) => Promise<T[]>,
) {
  const [items, setItems] = useState<T[]>([]);
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  const load = useCallback(
    () =>
      fetcher()
      .then(setItems)
      .catch((e) => console.error('fetch error:', e)),
    [fetcher],
  );

  useEffect(() => {
    load();
  }, [load]);

  const refresh = async () => {
    if (loading) return;
    setRefreshing(true);
    try {
      await load();
    } finally {
      setRefreshing(false);
    }
  };

  const remove = async (id: string) => {
    if (loading || refreshing) return;

    try {
      setLoading(true);
      const data = await deleteItem(id);
      if (data.length > 0) setItems((prev) => prev.filter((item) => item.id !== id));
    } catch (e) {
      console.error('delete error:', e);
    } finally {
      setLoading(false);
    }
  };

  return { items, setItems, load, refresh, refreshing, remove, setLoading, loading };
};
