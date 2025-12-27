import { Configuration } from './configuration';
import { Connection } from './resources/connection';
import { Pix, BankBillet } from './resources/charge';
import { BankBilletAccount } from './resources/financial';
import type { ConfigurationOptions } from './types/configuration';

interface ChargeProxy {
  readonly pix: typeof Pix;
  readonly bankBillet: typeof BankBillet;
}

interface FinancialProxy {
  readonly bankBilletAccount: typeof BankBilletAccount;
}

function createChargeProxy(connection: Connection): ChargeProxy {
  let pixResource: typeof Pix | null = null;
  let bankBilletResource: typeof BankBillet | null = null;

  return {
    get pix() {
      if (!pixResource) {
        pixResource = Pix.withConnection(connection) as typeof Pix;
      }
      return pixResource;
    },
    get bankBillet() {
      if (!bankBilletResource) {
        bankBilletResource = BankBillet.withConnection(connection) as typeof BankBillet;
      }
      return bankBilletResource;
    },
  };
}

function createFinancialProxy(connection: Connection): FinancialProxy {
  let bankBilletAccountResource: typeof BankBilletAccount | null = null;

  return {
    get bankBilletAccount() {
      if (!bankBilletAccountResource) {
        bankBilletAccountResource = BankBilletAccount.withConnection(
          connection
        ) as typeof BankBilletAccount;
      }
      return bankBilletAccountResource;
    },
  };
}

export class KobanaClient {
  private _configuration: Configuration;
  private _connection: Connection;
  private _chargeProxy: ChargeProxy | null = null;
  private _financialProxy: FinancialProxy | null = null;

  constructor(options: ConfigurationOptions) {
    this._configuration = new Configuration(options);
    this._connection = new Connection(this._configuration);
  }

  get configuration(): Configuration {
    return this._configuration;
  }

  configure(options: Partial<ConfigurationOptions>): void {
    if (options.apiToken !== undefined) {
      this._configuration.apiToken = options.apiToken;
    }
    if (options.environment !== undefined) {
      this._configuration.environment = options.environment;
    }
    if (options.apiVersion !== undefined) {
      this._configuration.apiVersion = options.apiVersion;
    }
    if (options.customHeaders !== undefined) {
      this._configuration.customHeaders = options.customHeaders;
    }
    if (options.debug !== undefined) {
      this._configuration.debug = options.debug;
    }

    this._connection = new Connection(this._configuration);
    this._chargeProxy = null;
    this._financialProxy = null;
  }

  get charge(): ChargeProxy {
    if (!this._chargeProxy) {
      this._chargeProxy = createChargeProxy(this._connection);
    }
    return this._chargeProxy;
  }

  get financial(): FinancialProxy {
    if (!this._financialProxy) {
      this._financialProxy = createFinancialProxy(this._connection);
    }
    return this._financialProxy;
  }
}

// Global configuration singleton
let globalConfiguration: Configuration | null = null;
let globalConnection: Connection | null = null;
let globalChargeProxy: ChargeProxy | null = null;
let globalFinancialProxy: FinancialProxy | null = null;

function getGlobalConnection(): Connection {
  if (!globalConnection) {
    throw new Error('Kobana not configured. Call Kobana.configure() first.');
  }
  return globalConnection;
}

export const Kobana = {
  configure(options: ConfigurationOptions): void {
    globalConfiguration = new Configuration(options);
    globalConnection = new Connection(globalConfiguration);
    globalChargeProxy = null;
    globalFinancialProxy = null;
  },

  get configuration(): Configuration | null {
    return globalConfiguration;
  },

  get charge(): ChargeProxy {
    if (!globalChargeProxy) {
      globalChargeProxy = createChargeProxy(getGlobalConnection());
    }
    return globalChargeProxy;
  },

  get financial(): FinancialProxy {
    if (!globalFinancialProxy) {
      globalFinancialProxy = createFinancialProxy(getGlobalConnection());
    }
    return globalFinancialProxy;
  },

  Client: KobanaClient,
};
