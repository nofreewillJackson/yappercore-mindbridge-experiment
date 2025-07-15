// doc.style.tsx
import { StyleSheet } from 'react-native';
import { colors } from '@/constants/colors';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: colors.light.primary,
  },
  headerText: {
    color: colors.light.lightSurface,
    fontSize: 24,
    marginBottom: 20,
    textAlign: 'center',
  },
  topGridContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  topGridItem: {
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 16,
    flex: 1,
    marginHorizontal: 4,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  topGridTitle: {
    fontWeight: 'bold',
  },
  topGridDate: {
    fontSize: 12,
    color: 'gray',
  },
  divider: {
    height: 1,
    backgroundColor: '#ccc',
    marginVertical: 16,
  },
  docItem: {
    backgroundColor: '#f9f9f9',
    borderRadius: 6,
    padding: 50,
    flex: 1,
    margin: 10, 
    minWidth: 0, 
    alignItems: 'center',
    justifyContent: 'center',
  },
  docTitle: {
    fontWeight: 'bold',
  },
  docDate: {
    fontSize: 12,
    color: 'gray',
  },
});
