// import { useNavigation } from '@react-navigation/native';
// import { Pressable, View, StyleSheet, Text } from 'react-native';
// import { MenuItem } from './menu-items';
// import { radius, spacing, useTheme } from '@/shared/theme';
// import { AppStackParamList } from '@/app/navigation/types';
// import { NativeStackNavigationProp } from '@react-navigation/native-stack';

// type AppNavProp = NativeStackNavigationProp<AppStackParamList>;

// export function NavigationButton({ item }: { item: MenuItem }) {
//   const navigation = useNavigation<AppNavProp>();
//   const { colors } = useTheme();
//   return (
//     <Pressable
//       key={item.route}
//       style={({ pressed }) => [
//         styles.button,
//         {
//           backgroundColor: pressed ? colors.border : colors.surface,
//           borderColor: colors.border,
//         },
//       ]}
//       onPress={() => navigation.navigate(item.route)}
//     >
//       <View style={styles.textBlock}>
//         <Text style={[styles.title, { color: colors.textPrimary }]}>{item.title}</Text>
//         <Text style={[styles.subtitle, { color: colors.textMuted }]}>{item.subtitle}</Text>
//       </View>
//       <Text style={[styles.arrow, { color: colors.textMuted }]}>›</Text>
//     </Pressable>
//   );
// }

// const styles = StyleSheet.create({
//   button: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//     borderWidth: 1,
//     borderRadius: radius.md,
//     paddingHorizontal: spacing.lg,
//     paddingVertical: spacing.lg,
//     minHeight: 72,
//   },
//   textBlock: {
//     flex: 1,
//     paddingRight: spacing.md,
//   },
//   title: {
//     fontSize: 18,
//     fontWeight: '700',
//   },
//   subtitle: {
//     fontSize: 13,
//     marginTop: spacing.xs,
//   },
//   arrow: {
//     fontSize: 24,
//     fontWeight: '600',
//   },
// });
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { ChevronRight } from 'lucide-react-native';
import type { AppStackParamList } from '@/app/navigation/types';
import { radius, spacing, useTheme } from '@/shared/theme';
import type { MenuItem } from './menu-items';

type AppNavProp = NativeStackNavigationProp<AppStackParamList>;

export function NavigationButton({ item }: { item: MenuItem }) {
  const navigation = useNavigation<AppNavProp>();
  const { colors } = useTheme();
  const Icon = item.icon;

  return (
    <Pressable
      style={({ pressed }) => [
        styles.button,
        {
          backgroundColor: pressed ? colors.border : colors.surface,
          borderColor: colors.border,
        },
      ]}
      onPress={() => navigation.navigate(item.route)}
    >
      {Icon && (
        <View
          style={[
            styles.iconBadge,
            {
              backgroundColor: colors.background,
              borderColor: colors.border,
            },
          ]}
        >
          <Icon size={24} color={colors.primary} />
        </View>
      )}

      <View style={styles.textBlock}>
        <Text style={[styles.title, { color: colors.textPrimary }]}>{item.title}</Text>
        <Text style={[styles.subtitle, { color: colors.textMuted }]}>{item.subtitle}</Text>
      </View>

      <ChevronRight size={22} color={colors.textMuted} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderRadius: radius.md,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.lg,
    minHeight: 72,
    gap: spacing.md,
  },
  iconBadge: {
    width: 44,
    height: 44,
    borderRadius: radius.sm,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  textBlock: {
    flex: 1,
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
  },
  subtitle: {
    fontSize: 13,
    marginTop: spacing.xs,
  },
});
