import type { Connection } from './connection';
import type { ResourceAttributes } from '../types/resources';
import type { RequestOptions } from '../types/api';
import { interpolate } from '../utils/string';

export class BaseResource {
  static resourceEndpoint = '';
  static primaryKeyField = 'id';
  static _connection: Connection | undefined;

  protected _connection: Connection | undefined;
  protected _attributes: ResourceAttributes;
  protected _errors: string[] = [];
  protected _created = false;
  protected _updated = false;

  constructor(attributes: ResourceAttributes = {}, connection?: Connection) {
    this._attributes = { ...attributes };
    this._connection = connection;
  }

  static withConnection(connection: Connection): typeof BaseResource {
    const ParentClass = this;

    const BoundClass = class extends ParentClass {
      static _connection = connection;

      constructor(attributes: ResourceAttributes = {}) {
        super(attributes, connection);
      }
    };

    // Copy static properties
    BoundClass.resourceEndpoint = this.resourceEndpoint;
    BoundClass.primaryKeyField = this.primaryKeyField;

    return BoundClass;
  }

  protected static getConnection(): Connection {
    if (!this._connection) {
      throw new Error(
        'No connection available. Use withConnection() or create a client first.'
      );
    }
    return this._connection;
  }

  static getUri(attributes: ResourceAttributes = {}): string {
    const endpoint = this.resourceEndpoint;
    const id = attributes[this.primaryKeyField];

    if (id !== undefined) {
      return interpolate(`${endpoint}/:${this.primaryKeyField}`, {
        [this.primaryKeyField]: id as string | number,
      });
    }

    return endpoint;
  }

  static async create(
    attributes: ResourceAttributes,
    options?: RequestOptions
  ): Promise<BaseResource> {
    const connection = this.getConnection();
    const response = await connection.post<ResourceAttributes>(
      this.resourceEndpoint,
      attributes,
      options
    );

    const instance = new this(response.data, connection);
    instance._created = true;
    return instance;
  }

  static async find(
    id: string | number,
    params?: ResourceAttributes
  ): Promise<BaseResource | null> {
    const connection = this.getConnection();
    const url = this.getUri({ [this.primaryKeyField]: id });

    try {
      const response = await connection.get<ResourceAttributes>(url, params);
      return new this(response.data, connection);
    } catch (error) {
      if ((error as Error).name === 'ResourceNotFoundError') {
        return null;
      }
      throw error;
    }
  }

  static async all(params?: ResourceAttributes): Promise<BaseResource[]> {
    const connection = this.getConnection();
    const response = await connection.get<ResourceAttributes[]>(
      this.resourceEndpoint,
      params
    );

    if (!Array.isArray(response.data)) {
      return [];
    }

    return response.data.map((attrs) => new this(attrs, connection));
  }

  static async findBy(params: ResourceAttributes): Promise<BaseResource | null> {
    const results = await this.all(params);
    return results.length > 0 ? results[0] : null;
  }

  static async findOrCreateBy(
    params: ResourceAttributes,
    attributes?: ResourceAttributes,
    options?: RequestOptions
  ): Promise<BaseResource> {
    const existing = await this.findBy(params);
    if (existing) {
      return existing;
    }
    return this.create({ ...params, ...attributes }, options);
  }

  get attributes(): ResourceAttributes {
    return { ...this._attributes };
  }

  get errors(): string[] {
    return [...this._errors];
  }

  get(key: string): unknown {
    return this._attributes[key];
  }

  set(key: string, value: unknown): void {
    this._attributes[key] = value;
  }

  get id(): string | number | undefined {
    const Constructor = this.constructor as typeof BaseResource;
    return this._attributes[Constructor.primaryKeyField] as string | number | undefined;
  }

  isNewRecord(): boolean {
    return this.id === undefined;
  }

  isCreated(): boolean {
    return this._created;
  }

  isUpdated(): boolean {
    return this._updated;
  }

  isValid(): boolean {
    return this._errors.length === 0;
  }

  getUri(): string {
    const Constructor = this.constructor as typeof BaseResource;
    return Constructor.getUri(this._attributes);
  }

  protected getConnection(): Connection {
    if (!this._connection) {
      const Constructor = this.constructor as typeof BaseResource;
      return Constructor.getConnection();
    }
    return this._connection;
  }

  async save(options?: RequestOptions): Promise<this> {
    const connection = this.getConnection();
    const Constructor = this.constructor as typeof BaseResource;

    if (this.isNewRecord()) {
      const response = await connection.post<ResourceAttributes>(
        Constructor.resourceEndpoint,
        this._attributes,
        options
      );
      this._attributes = response.data;
      this._created = true;
    } else {
      const response = await connection.put<ResourceAttributes>(
        this.getUri(),
        this._attributes,
        options
      );
      this._attributes = response.data;
      this._updated = true;
    }

    return this;
  }

  async update(newAttributes: ResourceAttributes, options?: RequestOptions): Promise<this> {
    this._attributes = { ...this._attributes, ...newAttributes };
    const connection = this.getConnection();

    const response = await connection.put<ResourceAttributes>(
      this.getUri(),
      this._attributes,
      options
    );
    this._attributes = response.data;
    this._updated = true;

    return this;
  }

  async delete(): Promise<boolean> {
    const connection = this.getConnection();

    try {
      await connection.delete(this.getUri());
      return true;
    } catch {
      return false;
    }
  }

  toJSON(): ResourceAttributes {
    return this.attributes;
  }
}
