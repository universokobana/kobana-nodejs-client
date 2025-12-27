import { describe, it, expect } from 'vitest';
import { toSnakeCase, toCamelCase, toPascalCase, interpolate } from '../src/utils/string';
import { keysToSnakeCase, keysToCamelCase, compact } from '../src/utils/object';

describe('String Utils', () => {
  describe('toSnakeCase', () => {
    it('should convert camelCase to snake_case', () => {
      expect(toSnakeCase('camelCase')).toBe('camel_case');
      expect(toSnakeCase('customerPersonName')).toBe('customer_person_name');
      expect(toSnakeCase('bankBilletAccountId')).toBe('bank_billet_account_id');
    });

    it('should convert PascalCase to snake_case', () => {
      expect(toSnakeCase('PascalCase')).toBe('pascal_case');
      expect(toSnakeCase('BankBillet')).toBe('bank_billet');
    });

    it('should handle already snake_case strings', () => {
      expect(toSnakeCase('snake_case')).toBe('snake_case');
      expect(toSnakeCase('already_snake')).toBe('already_snake');
    });

    it('should handle single words', () => {
      expect(toSnakeCase('word')).toBe('word');
      expect(toSnakeCase('Word')).toBe('word');
    });
  });

  describe('toCamelCase', () => {
    it('should convert snake_case to camelCase', () => {
      expect(toCamelCase('snake_case')).toBe('snakeCase');
      expect(toCamelCase('customer_person_name')).toBe('customerPersonName');
      expect(toCamelCase('bank_billet_account_id')).toBe('bankBilletAccountId');
    });

    it('should handle already camelCase strings', () => {
      expect(toCamelCase('camelCase')).toBe('camelCase');
    });

    it('should handle single words', () => {
      expect(toCamelCase('word')).toBe('word');
    });
  });

  describe('toPascalCase', () => {
    it('should convert snake_case to PascalCase', () => {
      expect(toPascalCase('snake_case')).toBe('SnakeCase');
      expect(toPascalCase('bank_billet')).toBe('BankBillet');
    });

    it('should convert camelCase to PascalCase', () => {
      expect(toPascalCase('camelCase')).toBe('CamelCase');
    });
  });

  describe('interpolate', () => {
    it('should replace template variables', () => {
      expect(interpolate('/users/:id', { id: '123' })).toBe('/users/123');
      expect(interpolate('/users/:userId/posts/:postId', { userId: '1', postId: '2' })).toBe(
        '/users/1/posts/2'
      );
    });

    it('should handle numeric values', () => {
      expect(interpolate('/items/:id', { id: 42 })).toBe('/items/42');
    });

    it('should keep unmatched variables', () => {
      expect(interpolate('/users/:id', {})).toBe('/users/:id');
      expect(interpolate('/users/:id', { other: 'value' })).toBe('/users/:id');
    });

    it('should handle undefined values', () => {
      expect(interpolate('/users/:id', { id: undefined })).toBe('/users/:id');
    });
  });
});

describe('Object Utils', () => {
  describe('keysToSnakeCase', () => {
    it('should convert object keys to snake_case', () => {
      const input = {
        customerName: 'John',
        customerEmail: 'john@example.com',
      };
      const expected = {
        customer_name: 'John',
        customer_email: 'john@example.com',
      };

      expect(keysToSnakeCase(input)).toEqual(expected);
    });

    it('should handle nested objects', () => {
      const input = {
        customerInfo: {
          personName: 'John',
          emailAddress: 'john@example.com',
        },
      };
      const expected = {
        customer_info: {
          person_name: 'John',
          email_address: 'john@example.com',
        },
      };

      expect(keysToSnakeCase(input)).toEqual(expected);
    });

    it('should handle arrays', () => {
      const input = {
        items: [{ itemName: 'A' }, { itemName: 'B' }],
      };
      const expected = {
        items: [{ item_name: 'A' }, { item_name: 'B' }],
      };

      expect(keysToSnakeCase(input)).toEqual(expected);
    });
  });

  describe('keysToCamelCase', () => {
    it('should convert object keys to camelCase', () => {
      const input = {
        customer_name: 'John',
        customer_email: 'john@example.com',
      };
      const expected = {
        customerName: 'John',
        customerEmail: 'john@example.com',
      };

      expect(keysToCamelCase(input)).toEqual(expected);
    });

    it('should handle nested objects', () => {
      const input = {
        customer_info: {
          person_name: 'John',
          email_address: 'john@example.com',
        },
      };
      const expected = {
        customerInfo: {
          personName: 'John',
          emailAddress: 'john@example.com',
        },
      };

      expect(keysToCamelCase(input)).toEqual(expected);
    });
  });

  describe('compact', () => {
    it('should remove undefined values', () => {
      const input = {
        name: 'John',
        email: undefined,
        age: 30,
        address: undefined,
      };
      const expected = {
        name: 'John',
        age: 30,
      };

      expect(compact(input)).toEqual(expected);
    });

    it('should keep null values', () => {
      const input = {
        name: 'John',
        email: null,
      };

      expect(compact(input)).toEqual(input);
    });

    it('should keep empty strings and zeros', () => {
      const input = {
        name: '',
        count: 0,
        active: false,
      };

      expect(compact(input)).toEqual(input);
    });
  });
});
