import CollectionsIcon from '../assets/icons/collections.svg';
import ShopIcon from '../assets/icons/shop.svg';

export const iconRegistry = {
  collections: CollectionsIcon,
  shop: ShopIcon,
} as const;

export type IconName = keyof typeof iconRegistry;
