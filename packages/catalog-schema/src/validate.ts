import Ajv from 'ajv';
import type { ErrorObject } from 'ajv';
import schema from '../resource.schema.json';

const ajv = new Ajv({ strict: false, allErrors: true });
const validateSchema = ajv.compile(schema);

export type ValidationResult = {
  valid: boolean;
  errors: { path: string; message: string }[];
};

export function validateResource(obj: unknown): ValidationResult {
  const valid = validateSchema(obj) as boolean;
  const errors = (validateSchema.errors ?? []).map((e: ErrorObject) => ({
    path: e.instancePath || '(root)',
    message: e.message ?? 'invalid',
  }));
  return { valid, errors };
}
