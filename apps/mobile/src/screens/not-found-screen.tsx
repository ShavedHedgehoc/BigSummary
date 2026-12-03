import { View } from 'react-native';
import { NotFound } from '@/widgets/not-found';
import { useTheme } from '@/shared/theme';

export function NotFoundScreen() {
  const { commonStyles } = useTheme();

  return (
    <View style={commonStyles.centeredScreen}>
      <NotFound />
    </View>
  );
}
