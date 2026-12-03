import { StatusBar } from 'expo-status-bar';
import { StyleSheet } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { TRPCProvider } from '@/shared/api/trpc';
import { AuthProvider } from '@/features/auth';
import { RootNavigator } from '@/app/navigation';
import { ThemeProvider, useTheme } from '@/shared/theme';

function AppShell() {
  const { colors, isDark } = useTheme();

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.headerBg }]}>
      <StatusBar style={isDark ? 'light' : 'light'} />
      <RootNavigator />
    </SafeAreaView>
  );
}

export function App() {
  return (
    <SafeAreaProvider>
      <ThemeProvider>
        <TRPCProvider>
          <AuthProvider>
            <AppShell />
          </AuthProvider>
        </TRPCProvider>
      </ThemeProvider>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
});
