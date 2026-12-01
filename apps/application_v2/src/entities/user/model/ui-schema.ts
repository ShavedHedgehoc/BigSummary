import { parseAsString } from 'nuqs/server';

export const userUiSchema = {
  selectedUserId: parseAsString.withDefault(''),
  resetPasswordUserId: parseAsString,
};
