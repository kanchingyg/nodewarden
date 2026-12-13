import assert from 'node:assert/strict';
import test from 'node:test';

import { APP_VERSION } from '../shared/app-version';
import { LIMITS } from '../src/config/limits';
import { buildVaultStatusResponse } from '../src/utils/vault-status';

test('vault status reports ready Bitwarden-compatible metadata', () => {
  const body = buildVaultStatusResponse();

  assert.equal(body.object, 'vaultStatus');
  assert.equal(body.status, 'ok');
  assert.equal(body.ready, true);
  assert.equal(body.appVersion, APP_VERSION);
  assert.equal(body.serverVersion, LIMITS.compatibility.bitwardenServerVersion);
});
