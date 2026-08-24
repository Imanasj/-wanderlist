import { useColorScheme } from 'react-native';

import { Colors, ThemeColor } from '@/constants/theme';

export function useTheme(): Record<ThemeColor, string> {
  const scheme = useColorScheme();
  const theme = scheme === 'dark' ? 'dark' : 'light';

  return Colors[theme];
}