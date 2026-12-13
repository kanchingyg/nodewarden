import { APP_VERSION } from '../../shared/app-version';
import { LIMITS } from '../config/limits';

export type VaultStatusResponse = {
  object: 'vaultStatus';
  status: 'ok';
  appVersion: string;
  serverVersion: string;
  ready: true;
};

/** Lightweight public vault status for Bitwarden-compatible health probes. */
export function buildVaultStatusResponse(): VaultStatusResponse {
  return {
    object: 'vaultStatus',
    status: 'ok',
    appVersion: APP_VERSION,
    serverVersion: LIMITS.compatibility.bitwardenServerVersion,
    ready: true,
  };
}
