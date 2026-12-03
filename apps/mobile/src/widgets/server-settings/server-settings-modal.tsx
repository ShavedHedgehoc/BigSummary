import { useEffect, useState } from 'react';
import {
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { RotateCcw, X } from 'lucide-react-native';
import { apiUrlStorage, DEFAULT_API_URL } from '@/shared/lib/api-url-storage';
import { IconButton, PrimaryButton, TextField } from '@/shared/ui';
import { radius, spacing, useTheme } from '@/shared/theme';

interface ServerSettingsModalProps {
  visible: boolean;
  onClose: () => void;
}

export function ServerSettingsModal({ visible, onClose }: ServerSettingsModalProps) {
  const { colors, commonStyles } = useTheme();
  const [url, setUrl] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    let isMounted = true;
    apiUrlStorage.getApiUrl().then((savedUrl) => {
      if (isMounted) setUrl(savedUrl);
    });
    return () => {
      isMounted = false;
    };
  }, []);

  const handleSave = async () => {
    const trimmed = url.trim();
    if (!trimmed) {
      setError('Укажите адрес сервера');
      return;
    }
    if (!trimmed.startsWith('http://') && !trimmed.startsWith('https://')) {
      setError('Адрес должен начинаться с http:// или https://');
      return;
    }

    setIsSaving(true);
    try {
      await apiUrlStorage.setApiUrl(trimmed);
      onClose();
    } finally {
      setIsSaving(false);
    }
  };

  const handleReset = async () => {
    setError(null);
    await apiUrlStorage.resetApiUrl();
    setUrl(DEFAULT_API_URL);
  };

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <KeyboardAvoidingView
        style={styles.backdrop}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <View style={[commonStyles.card, styles.modalCard]}>
          {/* Header */}
          <View style={styles.header}>
            <Text style={[styles.title, { color: colors.textPrimary }]}>Настройки сервера</Text>

            <IconButton
              variant="modal"
              icon={X}
              size={18}
              onPress={onClose}
              accessibilityLabel="Закрыть"
            />
          </View>

          {error && (
            <View
              style={[
                styles.errorBox,
                { backgroundColor: colors.dangerSurface, borderColor: colors.dangerBorder },
              ]}
            >
              <Text style={[styles.errorText, { color: colors.danger }]}>{error}</Text>
            </View>
          )}

          <TextField
            label="API URL (tRPC Public)"
            placeholder={DEFAULT_API_URL}
            value={url}
            onChangeText={setUrl}
            keyboardType="url"
            autoCapitalize="none"
            autoCorrect={false}
            returnKeyType="done"
            onSubmitEditing={handleSave}
          />

          <Text style={[styles.hint, { color: colors.textMuted }]} numberOfLines={2}>
            По умолчанию: {DEFAULT_API_URL}
          </Text>

          <View style={styles.actions}>
            <Pressable
              style={({ pressed }) => [
                styles.resetButton,
                {
                  backgroundColor: pressed ? colors.border : colors.background,
                  borderColor: colors.border,
                },
              ]}
              onPress={handleReset}
            >
              <RotateCcw size={16} color={colors.textSecondary} />
              <Text style={[styles.resetText, { color: colors.textSecondary }]}>Сбросить</Text>
            </Pressable>

            <View style={styles.saveWrapper}>
              <PrimaryButton title="Сохранить" onPress={handleSave} isLoading={isSaving} />
            </View>
          </View>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.55)',
    justifyContent: 'center',
    padding: spacing.lg,
  },
  modalCard: {
    width: '100%',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.lg,
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
  },
  closeButton: {
    width: 36,
    height: 36,
    borderRadius: radius.sm,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  errorBox: {
    borderWidth: 1,
    borderRadius: radius.sm,
    padding: spacing.md,
    marginBottom: spacing.md,
  },
  errorText: {
    fontSize: 13,
    textAlign: 'center',
  },
  hint: {
    fontSize: 12,
    marginTop: -spacing.sm,
    marginBottom: spacing.lg,
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  resetButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    height: 48,
    paddingHorizontal: spacing.md,
    borderRadius: radius.sm,
    borderWidth: 1,
    marginTop: spacing.sm,
    gap: spacing.xs,
  },
  resetText: {
    fontSize: 14,
    fontWeight: '600',
  },
  saveWrapper: {
    flex: 1,
  },
});
