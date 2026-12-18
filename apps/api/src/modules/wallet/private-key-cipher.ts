import {
  createCipheriv,
  createDecipheriv,
  randomBytes,
  scrypt,
  ScryptOptions,
} from 'crypto';

/**
 * Encrypts wallet private keys with the wallet password.
 *
 * The key is derived with scrypt and the data is sealed with AES-256-GCM, so a
 * wrong password or changed data fails instead of returning a wrong key. The
 * wallet address is authenticated too: a stored key can't be moved to another
 * wallet.
 *
 * Format: v1:<salt>:<iv>:<tag>:<ciphertext>, each part in base64.
 */
const VERSION = 'v1';
const SCRYPT: ScryptOptions = {
  N: 2 ** 17,
  r: 8,
  p: 1,
  maxmem: 256 * 1024 * 1024,
};

export class UnsupportedKeyFormatError extends Error {}

function deriveKey(password: string, salt: Buffer): Promise<Buffer> {
  return new Promise((resolve, reject) =>
    scrypt(password.normalize('NFKC'), salt, 32, SCRYPT, (error, key) =>
      error ? reject(error) : resolve(key),
    ),
  );
}

export async function encryptPrivateKey(
  privateKey: string,
  password: string,
  address: string,
): Promise<string> {
  const salt = randomBytes(16);
  const iv = randomBytes(12);
  const cipher = createCipheriv(
    'aes-256-gcm',
    await deriveKey(password, salt),
    iv,
  );
  cipher.setAAD(Buffer.from(address.toLowerCase()));
  const data = Buffer.concat([
    cipher.update(privateKey, 'utf8'),
    cipher.final(),
  ]);

  return [
    VERSION,
    ...[salt, iv, cipher.getAuthTag(), data].map((part) =>
      part.toString('base64'),
    ),
  ].join(':');
}

export async function decryptPrivateKey(
  stored: string,
  password: string,
  address: string,
): Promise<string> {
  const [version, ...parts] = stored.split(':');
  if (version !== VERSION || parts.length !== 4) {
    throw new UnsupportedKeyFormatError('Unsupported private key format');
  }

  const [salt, iv, tag, data] = parts.map((part) =>
    Buffer.from(part, 'base64'),
  );
  const decipher = createDecipheriv(
    'aes-256-gcm',
    await deriveKey(password, salt),
    iv,
    { authTagLength: 16 },
  );
  decipher.setAAD(Buffer.from(address.toLowerCase()));
  decipher.setAuthTag(tag);

  return Buffer.concat([decipher.update(data), decipher.final()]).toString(
    'utf8',
  );
}
