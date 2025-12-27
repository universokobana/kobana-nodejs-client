import { describe, it, expect } from 'vitest';
import { BaseResource } from '../../src/resources/base';

describe('BaseResource', () => {
  describe('constructor', () => {
    it('should initialize with empty attributes', () => {
      const resource = new BaseResource();

      expect(resource.attributes).toEqual({});
      expect(resource.errors).toEqual([]);
      expect(resource.isNewRecord()).toBe(true);
      expect(resource.isCreated()).toBe(false);
      expect(resource.isUpdated()).toBe(false);
    });

    it('should initialize with provided attributes', () => {
      const resource = new BaseResource({ id: 1, name: 'Test' });

      expect(resource.attributes).toEqual({ id: 1, name: 'Test' });
      expect(resource.id).toBe(1);
      expect(resource.isNewRecord()).toBe(false);
    });
  });

  describe('get/set', () => {
    it('should get attribute value', () => {
      const resource = new BaseResource({ name: 'John', age: 30 });

      expect(resource.get('name')).toBe('John');
      expect(resource.get('age')).toBe(30);
      expect(resource.get('unknown')).toBeUndefined();
    });

    it('should set attribute value', () => {
      const resource = new BaseResource();

      resource.set('name', 'John');
      resource.set('age', 30);

      expect(resource.get('name')).toBe('John');
      expect(resource.get('age')).toBe(30);
    });
  });

  describe('isValid', () => {
    it('should return true when no errors', () => {
      const resource = new BaseResource();

      expect(resource.isValid()).toBe(true);
    });
  });

  describe('getUri', () => {
    class TestResource extends BaseResource {
      static resourceEndpoint = '/test_resources';
    }

    it('should return endpoint for new record', () => {
      const resource = new TestResource();

      expect(resource.getUri()).toBe('/test_resources');
    });

    it('should return endpoint with id for existing record', () => {
      const resource = new TestResource({ id: 123 });

      expect(resource.getUri()).toBe('/test_resources/123');
    });
  });

  describe('static getUri', () => {
    class TestResource extends BaseResource {
      static resourceEndpoint = '/test_resources';
    }

    it('should return endpoint without id', () => {
      expect(TestResource.getUri()).toBe('/test_resources');
    });

    it('should return endpoint with id when provided', () => {
      expect(TestResource.getUri({ id: 456 })).toBe('/test_resources/456');
    });
  });

  describe('toJSON', () => {
    it('should return attributes as JSON', () => {
      const resource = new BaseResource({
        id: 1,
        name: 'Test',
        nested: { key: 'value' },
      });

      const json = resource.toJSON();

      expect(json).toEqual({
        id: 1,
        name: 'Test',
        nested: { key: 'value' },
      });
    });

    it('should return a copy of attributes', () => {
      const resource = new BaseResource({ id: 1 });
      const json = resource.toJSON();

      json.id = 999;

      expect(resource.id).toBe(1);
    });
  });

  describe('withConnection', () => {
    it('should create a bound class with connection', () => {
      class TestResource extends BaseResource {
        static resourceEndpoint = '/tests';
      }

      const mockConnection = {} as any;
      const BoundResource = TestResource.withConnection(mockConnection);

      expect(BoundResource.resourceEndpoint).toBe('/tests');
      expect(BoundResource._connection).toBe(mockConnection);
    });
  });
});
