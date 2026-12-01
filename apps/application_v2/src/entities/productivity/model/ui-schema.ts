import { parseAsInteger, parseAsBoolean } from 'nuqs/server';

export const productivityUiSchema = {
  selectedAuthorId: parseAsInteger,
  page: parseAsInteger.withDefault(1),
  limit: parseAsInteger.withDefault(10),
  pendingReport: parseAsBoolean.withDefault(false),
};
