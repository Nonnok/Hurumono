import { TextStyle } from 'react-native';
import { colors } from './colors';

type Typography = {
  [key: string]: TextStyle;
};

export const typography: Typography = {
  listItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  listItemTitle: {
    fontSize: 16,
  },
} as const;
