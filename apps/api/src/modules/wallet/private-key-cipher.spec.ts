import { ethers } from 'ethers';
import {
  decryptPrivateKey,
  encryptPrivateKey,
  UnsupportedKeyFormatError,
} from './private-key-cipher';

describe('private key cipher', () => {
  const { privateKey, address } = ethers.Wallet.createRandom();
  const password = 'SecurePassword123!';
  let stored: string;

  beforeAll(async () => {
    stored = await encryptPrivateKey(privateKey, password, address);
  });

  it('decrypts with the right password', async () => {
    await expect(decryptPrivateKey(stored, password, address)).resolves.toBe(
      privateKey,
    );
  });

  it('does not store the key in readable form', () => {
    const readable = stored
      .split(':')
      .map((part) => Buffer.from(part, 'base64').toString('utf8'))
      .join();
    expect(stored).not.toContain(privateKey.slice(2));
    expect(readable).not.toContain(privateKey.slice(2));
  });

  it('gives different output each time', async () => {
    await expect(
      encryptPrivateKey(privateKey, password, address),
    ).resolves.not.toBe(stored);
  });

  it('rejects a wrong password', async () => {
    await expect(decryptPrivateKey(stored, 'wrong', address)).rejects.toThrow();
  });

  it('rejects a key moved to another wallet', async () => {
    const other = ethers.Wallet.createRandom().address;
    await expect(decryptPrivateKey(stored, password, other)).rejects.toThrow();
  });

  it('rejects changed data', async () => {
    const parts = stored.split(':');
    const data = Buffer.from(parts[4], 'base64');
    data[0] ^= 1;
    parts[4] = data.toString('base64');
    await expect(
      decryptPrivateKey(parts.join(':'), password, address),
    ).rejects.toThrow();
  });

  it('refuses the old base64 format', async () => {
    const old = Buffer.from(privateKey).toString('base64');
    await expect(decryptPrivateKey(old, password, address)).rejects.toThrow(
      UnsupportedKeyFormatError,
    );
  });
});
