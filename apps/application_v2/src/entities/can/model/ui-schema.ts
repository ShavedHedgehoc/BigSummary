import { parseAsString } from 'nuqs/server';

export const canUiSchema = {
  selectedCanId: parseAsString.withDefault(''),
};
