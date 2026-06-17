import { StyleSheet } from 'react-native';
import { colors } from './colors';

export const globalStyles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor:'#F7F2E8',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.greenNatural,
  },
});
