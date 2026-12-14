import { supabase } from './client';

export type Work = {
  id: string;
  user_id: string;
  title: string; // 作品名
  medium: string | null; // 媒体
  condition: string | null; // 新品・中古
  damages: string[] | null; // 状態
  publication: string | null; // 第何版
  edition: string | null; // 通常版・特別版・レンタル落ち
  is_owned: boolean; // 持ってる？
  memo: string | null; // 自由メモ
  created_at: string;
};

export type NewWork = Pick<Work, 'title'> & Partial<Omit<Work, 'id' | 'user_id' | 'title' |'created_at'>>;

export async function createWork ({
  title,
  medium,
  condition,
  damages,
  publication,
  edition,
  is_owned,
  memo,
}: NewWork) {
  const { data, error } = await supabase
    .from('works')
    .insert({ title, medium, condition, damages, publication, edition, is_owned, memo })
    .select()
    .single();

  if ( error ) throw error;
  return data as Work;
}

export async function fetchWorks() {
  const { data, error } = await supabase
    .from('works')
    .select('*')
    .order('created_at', { ascending: false });

  if ( error ) throw error;
  return data as Work[];
}

export async function deleteWork(id: string) {
  const { data, error } = await supabase
    .from('works')
    .delete()
    .eq('id', id)
    .select();

  if ( error ) throw error;
  return data as Work[];
}