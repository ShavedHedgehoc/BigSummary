import { parseAsString } from 'nuqs/server';

export const employeeUiSchema = {
  selectedEmployeeId: parseAsString.withDefault(''),
};
