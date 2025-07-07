import { StyleSheet } from 'react-native';
import { colors } from '../../constants/colors';

export const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: 'rgb(36,35,111)',
  },
  safeArea: {
    flex: 1,
  },
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgb(36,35,111)',
  },
  title: {
    color: 'rgb(238, 239, 91)',
    fontSize: 32,
    fontWeight: 'bold',
  },
  button: {
    marginTop: 20,
    backgroundColor: 'rgb(238,239,91)',
    padding: 10,
    borderRadius: 5,
    width: '20%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  input: {
    width: '50%',
    backgroundColor: 'white',
    borderRadius: 5,
    padding: 12,
    marginTop: 16,
    fontSize: 16,
  },
  buttonText: {
    color: '#24236f',
    fontWeight: 'bold',
    fontSize: 16,
  },
  dividerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 24,
  },
  line: {
    flex: 1,
    height: 5,
    backgroundColor: colors.light.text,
  },
  orText: {
    marginHorizontal: 10,
    color: '#fff',
    fontSize: 14,
  },
  socialButtonRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 20, 
  },
  socialButton: {
    backgroundColor: '#fff',
    padding: 10,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    width: 50,
    height: 50,
  },
  socialIcon: {
    width: 24,
    height: 24,
  },

});