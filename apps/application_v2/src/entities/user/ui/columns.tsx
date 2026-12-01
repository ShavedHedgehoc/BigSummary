import { TApplicationUserItem } from '@repo/schemas';
import { ColumnDef } from '@tanstack/react-table';
import { UserRolesCell } from './user-roles-cell';
import { UserBannedCell } from './user-banned-cell';
import { UserNameCell } from './user-name-cell';
import { createFullHdColumn, createMdColumn, createMobileColumn } from '@/shared/ui';

type UserListColumn = ColumnDef<TApplicationUserItem>;
const mobileColumns: UserListColumn[] = [
  createMobileColumn({
    key: 'mobile-user-info',
    title: 'Пользователь',
    renderValue: (user) => <UserNameCell user={user} showEmail compact />,
  }),
  createMobileColumn({
    key: 'mobile-roles',
    grow: true,
    align: 'center',
    title: '',
    renderValue: (user) => <UserRolesCell roles={user.roles ?? []} isMobile={true} />,
  }),
  createMobileColumn({
    key: 'mobile-access',
    grow: true,
    align: 'center',
    title: '',
    renderValue: (user) => <UserBannedCell user={user} showTitle={false} />,
  }),
];

const mdColumns: UserListColumn[] = [
  createMdColumn({
    key: 'md-user-info',
    title: 'Пользователь',
    renderValue: (user) => <UserNameCell user={user} showEmail />,
  }),
  createMdColumn({
    key: 'md-access',
    title: 'Доступ',
    align: 'center',
    renderValue: (user) => <UserBannedCell user={user} showTitle={false} />,
  }),
  createMdColumn({
    key: 'md-plant',
    title: 'П',
    cellClassName: 'font-medium text-xs',
    renderValue: (user) => user.user_settings?.plant?.charAt(0).toUpperCase(),
  }),
  createMdColumn({
    key: 'md-roles',
    title: 'Роли',
    renderValue: (user) => <UserRolesCell roles={user.roles ?? []} isMobile />,
  }),
];

const fullHdColumns: UserListColumn[] = [
  createFullHdColumn({
    key: 'name',
    title: 'Пользователь',
    headerClassName: 'pl-3',
    renderValue: (user) => <UserNameCell user={user} />,
  }),
  createFullHdColumn({
    key: 'email',
    title: 'Электропочта',
    renderValue: (user) => user.email,
  }),
  createFullHdColumn({
    key: 'plant',
    title: 'Площадка',
    renderValue: (user) => user.user_settings?.plant,
  }),
  createFullHdColumn({
    key: 'roles',
    title: 'Роли',
    headerClassName: 'pl-2',
    renderValue: (user) => <UserRolesCell roles={user.roles ?? []} />,
  }),
  createFullHdColumn({
    key: 'access',
    title: 'Доступ',
    align: 'center',
    renderValue: (user) => <UserBannedCell user={user} />,
  }),
];

export const baseUserColumns: UserListColumn[] = [...mobileColumns, ...mdColumns, ...fullHdColumns];
