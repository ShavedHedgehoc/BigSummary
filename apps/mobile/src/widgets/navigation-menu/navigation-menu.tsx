import { StyleSheet, View } from 'react-native';
import { spacing } from '@/shared/theme';
import { MENU_ITEMS } from './menu-items';
import { NavigationButton } from './navigation-button';

export function NavigationMenu() {
  return (
    <View style={styles.list}>
      {MENU_ITEMS.map((item) => (
        <NavigationButton item={item} key={item.route} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  list: {
    width: '100%',
    gap: spacing.md,
  },
});
