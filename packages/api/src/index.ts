export { supabase } from './client';
export {
  createSessionFromUrl,
  signInWithEmail,
  signInWithTestAccount
} from './auth';
export {
  createShop,
  fetchShops,
} from './shops';
export type { Shop } from './shops';
export {
  createWork,
  fetchWorks,
} from './works';
export type { Work, NewWork } from './works';