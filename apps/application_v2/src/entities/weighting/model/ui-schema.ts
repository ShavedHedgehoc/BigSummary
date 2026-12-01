import { parseAsString, parseAsBoolean } from 'nuqs/server';

export const traceWeightingUiSchema = {
  selectedProductId: parseAsString.withDefault(''),
  selectedBatchId: parseAsString.withDefault(''),
  pendingReport: parseAsBoolean.withDefault(false),
};
