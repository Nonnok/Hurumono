import { useColorScheme as useRNColorScheme } from 'react-native';

/**
 * Returns 'light' | 'dark'.
 * React Native 0.86+ can return 'unspecified', which is treated as 'light'.
 */
export function useColorScheme(): 'light' | 'dark' {
  const colorScheme = useRNColorScheme();
  return colorScheme === 'dark' ? 'dark' : 'light';
}
