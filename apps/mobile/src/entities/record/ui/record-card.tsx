import { Pressable, StyleSheet, Text, View } from 'react-native';
import { QrCode } from 'lucide-react-native';
import type { TApplicationDocDetailRowItem } from '@repo/schemas';
import { radius, spacing, useTheme } from '@/shared/theme';
import { RECORD_CARD_CONFIG } from '../model/record-card.config';

interface RecordCardProps {
  record: TApplicationDocDetailRowItem;
  isCanSelected?: boolean;
  isSelected?: boolean;
  onSelect?: () => void;
  isDigitalMarking?: boolean;
}

function formatTime(value: Date | string | null | undefined): string | null {
  if (!value) return null;
  const date = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(date.getTime())) return null;
  return date.toLocaleTimeString('ru-RU', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });
}

export function RecordCard({
  record,
  isCanSelected = false,
  isSelected = false,
  onSelect,
  isDigitalMarking = false,
}: RecordCardProps) {
  const { colors, isDark } = useTheme();

  const statusKey = String(record?.stateValue ?? 'null');
  const statusTheme = RECORD_CARD_CONFIG[statusKey] ?? RECORD_CARD_CONFIG.null;
  const palette = isDark ? statusTheme.dark : statusTheme.light;

  const formattedTime = formatTime(record.stateTime);
  const planText = record.plan?.toLocaleString('ru-RU') ?? '-';
  const factText = record.fact?.toLocaleString('ru-RU') ?? '-';

  return (
    <Pressable
      disabled={!isCanSelected}
      onPress={onSelect}
      style={({ pressed }) => [
        styles.card,
        {
          backgroundColor: palette.bg,
          borderColor: isSelected
            ? isDark
              ? '#ffffff'
              : '#0f172a'
            : (palette.border ?? colors.border),
          borderWidth: isSelected ? 2 : 1,
        },
        isCanSelected && pressed && styles.pressed,
      ]}
    >
      {/* Row 1: Conveyor + Time */}
      <View style={styles.rowBetween}>
        <Text style={[styles.conveyor, { color: palette.text }]} numberOfLines={1}>
          {record.conveyor}
        </Text>
        {formattedTime && (
          <Text style={[styles.time, { color: palette.text }]}>{formattedTime}</Text>
        )}
      </View>

      {/* Row 2: Marking + Boil */}
      <View style={styles.rowBaseline}>
        <Text style={[styles.marking, { color: palette.text }]} numberOfLines={1}>
          {record.marking || '-'}
        </Text>
        <Text style={[styles.smallText, { color: palette.text }]}>{record.boil}</Text>
      </View>

      {/* Row 3: Plan / Fact */}
      <View style={styles.rowBetween}>
        <Text style={[styles.planLabel, { color: palette.text }]}>
          {isDigitalMarking ? 'Выпуск/План' : 'План'}
        </Text>
        <Text style={[styles.smallText, { color: palette.text }]}>
          {isDigitalMarking ? `${factText} / ${planText}` : planText}
        </Text>
      </View>

      {/* Row 4: State + QR icon */}
      <View style={[styles.rowBetween, styles.footerRow]}>
        <Text style={[styles.stateText, { color: palette.stateColor }]} numberOfLines={1}>
          {record.state}
        </Text>
        {isDigitalMarking && <QrCode size={18} color={palette.text} />}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: radius.sm,
    padding: spacing.md,
    minHeight: 120,
    justifyContent: 'space-between',
    gap: spacing.xs,
  },
  pressed: {
    opacity: 0.88,
    transform: [{ scale: 0.99 }],
  },
  rowBetween: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: spacing.sm,
  },
  rowBaseline: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'baseline',
    gap: spacing.sm,
  },
  conveyor: {
    fontSize: 16,
    fontWeight: '700',
    flexShrink: 1,
  },
  time: {
    fontSize: 13,
    fontWeight: '500',
    fontVariant: ['tabular-nums'],
  },
  marking: {
    fontSize: 13,
    fontWeight: '500',
    maxWidth: '68%',
  },
  planLabel: {
    fontSize: 13,
    fontWeight: '500',
    opacity: 0.9,
  },
  smallText: {
    fontSize: 12,
    fontWeight: '500',
  },
  footerRow: {
    marginTop: spacing.xs,
  },
  stateText: {
    flex: 1,
    fontSize: 12,
    fontWeight: '600',
  },
});
