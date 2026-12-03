import { View } from 'react-native';
import { NavigationMenu } from '@/widgets/navigation-menu';
import { useTheme } from '@/shared/theme';

export function MainScreen() {
  const { commonStyles } = useTheme();

  return (
    <View style={commonStyles.paddingScreen}>
      <NavigationMenu />
    </View>
  );
}
