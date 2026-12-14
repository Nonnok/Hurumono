import { supabase } from './client';

export type Shop = {
  id: string;
  user_id: string;
  name: string;
  address: string | null;
  memo: string | null;
  created_at: string;
};

export async function createShop (name: string) {
  const { data, error } = await supabase
    .from('shops')
    .insert({ name })
    .select()
    .single();

  if ( error ) throw error;
  return data as Shop;
};

export async function fetchShops() {
  const { data, error } = await supabase
    .from('shops')
    .select('*')
    .order('created_at', { ascending: false });

  if ( error ) throw error;
  return data as Shop[];
};

export async function deleteShop(id: string) {
  const { data, error } = await supabase
    .from('shops')
    .delete()
    .eq('id', id)
    .select();

  if ( error ) throw error;
  return data as Shop[];
}