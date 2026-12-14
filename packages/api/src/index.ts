export { supabase } from './client';
export {
  createSessionFromUrl,
  signInWithEmail,
  signInWithTestAccount
} from './auth';
export {
  createShop,
  fetchShops,
  deleteShop,
} from './shops';
export type { Shop } from './shops';
export {
  createWork,
  fetchWorks,
  deleteWork,
} from './works';
export type { Work, NewWork } from './works';