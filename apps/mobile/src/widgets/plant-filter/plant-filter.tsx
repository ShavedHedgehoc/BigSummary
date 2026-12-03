import { useState } from 'react';
import { FlatList, Modal, Pressable, StyleSheet, Text, View } from 'react-native';
import { Check, ChevronDown, SlidersHorizontal, X } from 'lucide-react-native';
import { IconButton } from '@/shared/ui';
import { radius, spacing, useTheme } from '@/shared/theme';

export interface PlantFilterItem {
  id: string;
  value: string;
}

interface DashFilterProps {
  plants: PlantFilterItem[];
  selectedPlantId: string | null;
  onChange: (nextId: string | null) => void;
}

export function DashFilter({ plants, selectedPlantId, onChange }: DashFilterProps) {
  const { colors, commonStyles } = useTheme();
  const [isOpen, setIsOpen] = useState(false);

  const selectedPlant = plants.find((p) => p.id === selectedPlantId);

  const handleSelect = (id: string | null) => {
    onChange(id);
    setIsOpen(false);
  };

  return (
    <>
      {/* Кнопка открытия фильтра на экране */}
      <Pressable
        style={({ pressed }) => [
          styles.triggerButton,
          {
            backgroundColor: pressed ? colors.border : colors.surface,
            borderColor: selectedPlant ? colors.primary : colors.border,
          },
        ]}
        onPress={() => setIsOpen(true)}
      >
        <View style={styles.triggerLeft}>
          <SlidersHorizontal size={18} color={selectedPlant ? colors.primary : colors.textMuted} />
          <Text
            style={[
              styles.triggerText,
              { color: selectedPlant ? colors.textPrimary : colors.textMuted },
            ]}
            numberOfLines={1}
          >
            {selectedPlant ? selectedPlant.value : 'Площадка: Все'}
          </Text>
        </View>

        <ChevronDown size={18} color={colors.textMuted} />
      </Pressable>

      {/* Нижняя шторка выбора площадки */}
      <Modal
        visible={isOpen}
        transparent
        animationType="slide"
        onRequestClose={() => setIsOpen(false)}
      >
        <Pressable style={styles.backdrop} onPress={() => setIsOpen(false)}>
          {/* Предотвращаем закрытие при клике внутри самой карточки */}
          <Pressable
            style={[
              commonStyles.card,
              styles.sheet,
              { backgroundColor: colors.surface, borderColor: colors.border },
            ]}
            onPress={(e) => e.stopPropagation()}
          >
            <View style={styles.sheetHeader}>
              <Text style={[styles.sheetTitle, { color: colors.textPrimary }]}>
                Выберите площадку
              </Text>
              <IconButton
                icon={X}
                size={18}
                onPress={() => setIsOpen(false)}
                accessibilityLabel="Закрыть фильтр"
              />
            </View>

            <FlatList
              data={plants}
              keyExtractor={(item) => item.id}
              style={styles.list}
              contentContainerStyle={styles.listContent}
              ListHeaderComponent={
                <OptionRow
                  label="Все площадки"
                  isSelected={selectedPlantId === null}
                  onPress={() => handleSelect(null)}
                />
              }
              renderItem={({ item }) => (
                <OptionRow
                  label={item.value}
                  isSelected={selectedPlantId === item.id}
                  onPress={() => handleSelect(item.id)}
                />
              )}
            />
          </Pressable>
        </Pressable>
      </Modal>
    </>
  );
}

function OptionRow({
  label,
  isSelected,
  onPress,
}: {
  label: string;
  isSelected: boolean;
  onPress: () => void;
}) {
  const { colors } = useTheme();

  return (
    <Pressable
      style={({ pressed }) => [
        styles.optionRow,
        {
          backgroundColor: pressed ? colors.border : colors.background,
          borderColor: isSelected ? colors.primary : colors.border,
        },
      ]}
      onPress={onPress}
    >
      <Text
        style={[
          styles.optionText,
          {
            color: colors.textPrimary,
            fontWeight: isSelected ? '700' : '500',
          },
        ]}
      >
        {label}
      </Text>

      {isSelected && <Check size={18} color={colors.primary} />}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  triggerButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    height: 44,
    paddingHorizontal: spacing.md,
    borderRadius: radius.sm,
    borderWidth: 1,
    gap: spacing.sm,
  },
  triggerLeft: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  triggerText: {
    fontSize: 14,
    fontWeight: '600',
  },
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.55)',
    justifyContent: 'flex-end',
  },
  sheet: {
    borderBottomLeftRadius: 0,
    borderBottomRightRadius: 0,
    borderTopLeftRadius: radius.md,
    borderTopRightRadius: radius.md,
    maxHeight: '75%',
    paddingBottom: spacing.xl,
  },
  sheetHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.md,
  },
  sheetTitle: {
    fontSize: 18,
    fontWeight: '700',
  },
  list: {
    flexGrow: 0,
  },
  listContent: {
    gap: spacing.sm,
    paddingVertical: spacing.xs,
  },
  optionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    borderRadius: radius.sm,
    borderWidth: 1,
    minHeight: 48,
  },
  optionText: {
    fontSize: 15,
    flex: 1,
    paddingRight: spacing.sm,
  },
});
