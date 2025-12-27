import { toSnakeCase, toCamelCase } from './string';

/**
 * Transform object keys using a transformation function
 */
export function transformKeys<T extends Record<string, unknown>>(
  obj: T,
  transformer: (key: string) => string
): Record<string, unknown> {
  if (obj === null || typeof obj !== 'object') {
    return obj;
  }

  if (Array.isArray(obj)) {
    return obj.map((item) =>
      typeof item === 'object' && item !== null
        ? transformKeys(item as Record<string, unknown>, transformer)
        : item
    ) as unknown as Record<string, unknown>;
  }

  const result: Record<string, unknown> = {};

  for (const [key, value] of Object.entries(obj)) {
    const newKey = transformer(key);
    if (typeof value === 'object' && value !== null) {
      result[newKey] = transformKeys(value as Record<string, unknown>, transformer);
    } else {
      result[newKey] = value;
    }
  }

  return result;
}

/**
 * Convert object keys from camelCase to snake_case
 */
export function keysToSnakeCase<T extends Record<string, unknown>>(
  obj: T
): Record<string, unknown> {
  return transformKeys(obj, toSnakeCase);
}

/**
 * Convert object keys from snake_case to camelCase
 */
export function keysToCamelCase<T extends Record<string, unknown>>(
  obj: T
): Record<string, unknown> {
  return transformKeys(obj, toCamelCase);
}

/**
 * Remove undefined values from an object
 */
export function compact<T extends Record<string, unknown>>(obj: T): Partial<T> {
  const result: Partial<T> = {};

  for (const [key, value] of Object.entries(obj)) {
    if (value !== undefined) {
      (result as Record<string, unknown>)[key] = value;
    }
  }

  return result;
}
