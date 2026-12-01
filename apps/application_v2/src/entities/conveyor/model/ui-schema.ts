import { parseAsString } from 'nuqs/server';

export const conveyorUiSchema = {
  selectedConveyorId: parseAsString.withDefault(''),
};
