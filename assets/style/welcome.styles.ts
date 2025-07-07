import { StyleSheet, Platform } from 'react-native';
import { colors } from '@/constants/colors';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.light.skyBlue,
  },
  icon: {
    marginRight: 8,
  },
  title: {
    color: colors.light.text,
    fontSize: 32,
  },
  subtitle: {
    color: colors.light.text,
    fontSize: 24,
    textAlign: 'center',
  },
  button: {
    marginTop: 20,
    backgroundColor: colors.light.vibrantAccent,
    padding: 10,
    borderRadius: 5,
    width: 220,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  buttonText: {
    color: colors.light.text,
    fontSize: 16,
    marginRight: 8,
  },
  buttonRow: Platform.select({
    web: {
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center',
      gap: 16, 
    },
    default: {
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
    },
  }),
});
