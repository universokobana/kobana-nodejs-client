/**
 * Convert a string from camelCase or PascalCase to snake_case
 */
export function toSnakeCase(str: string): string {
  return str
    .replace(/([A-Z])/g, '_$1')
    .toLowerCase()
    .replace(/^_/, '');
}

/**
 * Convert a string from snake_case to camelCase
 */
export function toCamelCase(str: string): string {
  return str.replace(/_([a-z])/g, (_, letter) => letter.toUpperCase());
}

/**
 * Convert a string from snake_case or camelCase to PascalCase
 */
export function toPascalCase(str: string): string {
  const camel = toCamelCase(str);
  return camel.charAt(0).toUpperCase() + camel.slice(1);
}

/**
 * Interpolate template variables in a string
 * Example: interpolate('/users/:id', { id: '123' }) => '/users/123'
 */
export function interpolate(
  template: string,
  values: Record<string, string | number | undefined>
): string {
  return template.replace(/:(\w+)/g, (_, key) => {
    const value = values[key];
    return value !== undefined ? String(value) : `:${key}`;
  });
}
