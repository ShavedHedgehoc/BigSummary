import { StyleSheet, Text, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { AppStackParamList } from '@/app/navigation/types';
import { PrimaryButton } from '@/shared/ui';
import { spacing, useTheme } from '@/shared/theme';

type AppNavProp = NativeStackNavigationProp<AppStackParamList>;

interface NotFoundProps {
  title?: string;
  subtitle?: string;
  onGoHome?: () => void;
}

export function NotFound({
  title = 'Страница не найдена',
  subtitle = 'Запрашиваемый раздел не существует или находится в разработке',
  onGoHome,
}: NotFoundProps) {
  const navigation = useNavigation<AppNavProp>();
  const { colors, commonStyles } = useTheme();

  const handlePress = () => {
    if (onGoHome) {
      onGoHome();
      return;
    }
    if (navigation.canGoBack()) {
      navigation.goBack();
    } else {
      navigation.navigate('Home');
    }
  };

  return (
    <View style={[commonStyles.card, styles.card]}>
      <Text style={[styles.code, { color: colors.textPlaceholder }]}>404</Text>
      <Text style={[styles.title, { color: colors.textPrimary }]}>{title}</Text>
      <Text style={[styles.subtitle, { color: colors.textMuted }]}>{subtitle}</Text>

      <View style={styles.buttonWrapper}>
        <PrimaryButton title="На главную" onPress={handlePress} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '100%',
    alignItems: 'center',
  },
  code: {
    fontSize: 40,
    fontWeight: '800',
    marginBottom: spacing.xs,
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 14,
    textAlign: 'center',
    marginTop: spacing.sm,
    marginBottom: spacing.lg,
  },
  buttonWrapper: {
    width: '100%',
  },
});
