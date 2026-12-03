import { ActivityIndicator, View } from 'react-native';
import { NavigationContainer, type LinkingOptions } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useAuth } from '@/features/auth';
import { LoginScreen, MainScreen, NotFoundScreen } from '@/screens';
import { MainHeader } from '@/widgets/main-header';
import { useTheme } from '@/shared/theme';
import type { AppStackParamList, AuthStackParamList } from './types';

const AuthStack = createNativeStackNavigator<AuthStackParamList>();
const AppStack = createNativeStackNavigator<AppStackParamList>();

const linking: LinkingOptions<AppStackParamList> = {
  prefixes: [],
  config: {
    screens: {
      Home: '',
      //   Scan: 'scan',
      //   Tasks: 'tasks',
      //   Inventory: 'inventory',
      NotFound: '*',
    },
  },
};

function AuthenticatedNavigator() {
  const { colors, commonStyles } = useTheme();
  return (
    <View style={commonStyles.flex}>
      <MainHeader />
      <AppStack.Navigator
        screenOptions={{
          headerStyle: { backgroundColor: colors.surface },
          headerTintColor: colors.textPrimary,
          headerTitleStyle: { fontWeight: '700' },
          headerShadowVisible: false,
          contentStyle: { backgroundColor: colors.background },
        }}
      >
        <AppStack.Screen
          name="Home"
          component={MainScreen}
          options={{ title: 'Электросводка 2.0' }}
        />
        <AppStack.Screen
          name="Summary"
          component={NotFoundScreen}
          options={{ title: 'Сканирование' }}
        />
        <AppStack.Screen name="Foreman" component={NotFoundScreen} options={{ title: 'Задания' }} />
        <AppStack.Screen
          name="Operator"
          component={NotFoundScreen}
          options={{ title: 'Инвентаризация' }}
        />
        <AppStack.Screen
          name="NotFound"
          component={NotFoundScreen}
          options={{ title: 'Не найдено' }}
        />
      </AppStack.Navigator>
    </View>
  );
}

export function RootNavigator() {
  const { isInitializing, isAuthenticated } = useAuth();
  const { colors, commonStyles } = useTheme();
  if (isInitializing) {
    return (
      <View style={commonStyles.fullCenterContent}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  return (
    <NavigationContainer linking={isAuthenticated ? linking : undefined}>
      {isAuthenticated ? (
        <AuthenticatedNavigator />
      ) : (
        <AuthStack.Navigator screenOptions={{ headerShown: false }}>
          <AuthStack.Screen name="Login" component={LoginScreen} />
        </AuthStack.Navigator>
      )}
    </NavigationContainer>
  );
}
