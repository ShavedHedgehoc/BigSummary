import { parseAsString } from 'nuqs/server';

export const boilUiSchema = {
  selectedBoilId: parseAsString.withDefault(''),
};
