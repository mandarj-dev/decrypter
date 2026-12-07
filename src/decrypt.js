import { md5 } from './crypto/md5.js';
import { decryptAes256Cbc } from './crypto/aesCbc.js';

const SALTED_HEADER = new TextEncoder().encode('Salted__');

/**
 * OpenSSL EVP_BytesToKey (MD5) — same algorithm as lib/decrypt.mjs.
 */
function deriveKeyAndIv(password, salt, keyLength = 32, ivLength = 16) {
  const pass = new TextEncoder().encode(password);
  const total = keyLength + ivLength;
  const out = new Uint8Array(total);
  let filled = 0;
  let prev = new Uint8Array(0);

  while (filled < total) {
    const chunk = new Uint8Array(prev.length + pass.length + salt.length);
    chunk.set(prev, 0);
    chunk.set(pass, prev.length);
    chunk.set(salt, prev.length + pass.length);
    prev = md5(chunk);
    const take = Math.min(prev.length, total - filled);
    out.set(prev.subarray(0, take), filled);
    filled += take;
  }

  return {
    key: out.subarray(0, keyLength),
    iv: out.subarray(keyLength, keyLength + ivLength),
  };
}

function decodeBase64(str) {
  try {
    const bin = atob(str.replace(/\s+/g, ''));
    const out = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
    return out;
  } catch {
    throw new Error("Invalid data format (missing 'Salted__')");
  }
}

function utf8Decode(bytes) {
  try {
    return new TextDecoder('utf-8', { fatal: true }).decode(bytes);
  } catch {
    throw new Error('invalid key or corrupted data');
  }
}

/**
 * Decrypt AES-encrypted data (OpenSSL/CryptoJS format with Salted__ header).
 * Sync API — matches previous crypto-js behavior.
 * @param {string} encryptedData - Base64-encoded ciphertext
 * @param {string} secretKey - Secret key
 * @returns {string} Decrypted plaintext
 */
export function decryptAES(encryptedData, secretKey) {
  try {
    const encrypted = decodeBase64(encryptedData);

    if (encrypted.length < 16) {
      throw new Error("Invalid data format (missing 'Salted__')");
    }

    for (let i = 0; i < 8; i++) {
      if (encrypted[i] !== SALTED_HEADER[i]) {
        throw new Error("Invalid data format (missing 'Salted__')");
      }
    }

    const salt = encrypted.subarray(8, 16);
    const ciphertext = encrypted.subarray(16);
    const { key, iv } = deriveKeyAndIv(secretKey, salt);
    const decrypted = decryptAes256Cbc(ciphertext, key, iv);
    const decryptedText = utf8Decode(decrypted);

    if (!decryptedText) {
      throw new Error('invalid key or corrupted data');
    }

    return decryptedText;
  } catch (error) {
    const msg = error.message || 'unknown error';
    if (msg.includes('Decryption failed:')) throw error;
    throw new Error(`Decryption failed: ${msg}`);
  }
}
