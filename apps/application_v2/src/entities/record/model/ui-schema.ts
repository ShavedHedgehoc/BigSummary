import { parseAsString } from 'nuqs/server';

export const recordUiSchema = {
  selectedRecordId: parseAsString.withDefault(''),
};
