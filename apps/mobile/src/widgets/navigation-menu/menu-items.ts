import { AppStackParamList } from '@/app/navigation/types';
import { Boxes, ClipboardList, ScanBarcode, type LucideIcon } from 'lucide-react-native';

export interface MenuItem {
  route: Exclude<keyof AppStackParamList, 'Home' | 'NotFound'>;
  title: string;
  subtitle: string;
  icon?: LucideIcon;
}

export const MENU_ITEMS: MenuItem[] = [
  {
    route: 'Summary',
    title: 'Сводка',
    subtitle: 'Состояние текущей сводки',
    icon: ClipboardList,
  },
  {
    route: 'Foreman',
    title: 'Задания',
    subtitle: 'Список активных документов',
    icon: Boxes,
  },
  {
    route: 'Operator',
    title: 'Инвентаризация',
    subtitle: 'Сверка остатков на складе',
    icon: ScanBarcode,
  },
];
