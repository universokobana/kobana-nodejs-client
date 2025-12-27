import { Polly } from '@pollyjs/core';
import NodeHttpAdapter from '@pollyjs/adapter-node-http';
import FSPersister from '@pollyjs/persister-fs';
import path from 'path';
import { config } from 'dotenv';

// Load environment variables for tests
config();

// Register Polly adapters and persisters
Polly.register(NodeHttpAdapter);
Polly.register(FSPersister);

// Default Polly configuration for all tests
export function setupPolly(recordingName: string): Polly {
  return new Polly(recordingName, {
    adapters: ['node-http'],
    persister: 'fs',
    persisterOptions: {
      fs: {
        recordingsDir: path.resolve(__dirname, './recordings'),
      },
    },
    recordIfMissing: true,
    matchRequestsBy: {
      headers: false,
      body: true,
      order: false,
    },
    // Filter out sensitive data from recordings
    recordFailedRequests: true,
  });
}

// Helper to filter tokens from recorded requests
export function filterSensitiveData(polly: Polly): void {
  polly.server.any().on('beforePersist', (_req, recording) => {
    // Filter Authorization header
    if (recording.request.headers) {
      const authIndex = recording.request.headers.findIndex(
        (h: { name: string }) => h.name.toLowerCase() === 'authorization'
      );
      if (authIndex !== -1) {
        recording.request.headers[authIndex].value = 'Bearer [FILTERED]';
      }
    }
  });
}

// Test configuration
export const testConfig = {
  apiToken: process.env.KOBANA_API_TOKEN || 'test-token',
  environment: 'sandbox' as const,
};
