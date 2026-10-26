const ENCRYPTED_KEYS = [
  'data',
  'encrypted',
  'ciphertext',
  'payload',
  'encryptedData',
  'encrypted_data',
  'response',
  'result',
  'body',
  'message',
  'content',
];

const CIPHER_PREFIX = 'U2FsdGVkX1';

function stripQuotes(value) {
  if (
    (value.startsWith('"') && value.endsWith('"')) ||
    (value.startsWith("'") && value.endsWith("'"))
  ) {
    return value.slice(1, -1).trim();
  }
  return value;
}

function collapseWhitespace(value) {
  return value.replace(/\s+/g, '');
}

function looksLikeEncryptedBase64(value) {
  const compact = collapseWhitespace(value);
  if (!compact || compact.startsWith('{') || compact.startsWith('[')) return false;
  if (compact.startsWith(CIPHER_PREFIX)) return true;
  return /^[A-Za-z0-9+/]+=*$/.test(compact) && compact.length > 16;
}

function findEncryptedValue(value) {
  if (typeof value === 'string') {
    const trimmed = value.trim();
    if (looksLikeEncryptedBase64(trimmed)) return collapseWhitespace(trimmed);
    try {
      return findEncryptedValue(JSON.parse(trimmed));
    } catch {
      return null;
    }
  }

  if (Array.isArray(value)) {
    for (const item of value) {
      const found = findEncryptedValue(item);
      if (found) return found;
    }
    return null;
  }

  if (!value || typeof value !== 'object') return null;

  for (const key of ENCRYPTED_KEYS) {
    if (Object.prototype.hasOwnProperty.call(value, key)) {
      const found = findEncryptedValue(value[key]);
      if (found) return found;
    }
  }

  for (const nested of Object.values(value)) {
    const found = findEncryptedValue(nested);
    if (found) return found;
  }

  return null;
}

/**
 * Pull ciphertext out of a pasted API log block, e.g.
 * [ts] POST /api/payment-gateway
 * Request: { "data": "U2FsdGVkX1..." }
 */
function extractFromLogBlock(value) {
  const dataMatch = value.match(/"data"\s*:\s*"((?:\\.|[^"\\])*)"/);
  if (dataMatch?.[1]) {
    const unescaped = dataMatch[1].replace(/\\"/g, '"').replace(/\\\\/g, '\\');
    if (looksLikeEncryptedBase64(unescaped)) return collapseWhitespace(unescaped);
  }

  const cipherMatch = value.match(/U2FsdGVkX1[A-Za-z0-9+/=]+/);
  if (cipherMatch?.[0]) return cipherMatch[0];

  const reqIdx = value.search(/Request:\s*\{/i);
  if (reqIdx !== -1) {
    const jsonStart = value.indexOf('{', reqIdx);
    if (jsonStart !== -1) {
      try {
        // Best-effort: try parsing from Request JSON through end of paste
        const slice = value.slice(jsonStart);
        const parsed = JSON.parse(slice);
        const extracted = findEncryptedValue(parsed);
        if (extracted) return extracted;
      } catch {
        // Ignore — regex paths above usually cover payment-gateway pastes.
      }
    }
  }

  return null;
}

/**
 * Normalize pasted ciphertext — unwrap JSON wrappers like { "data": "U2FsdGVkX1..." }
 * and API log blocks (payment-gateway Request.data, etc.).
 * @param {string} raw
 * @returns {{ value: string, cleaned: boolean }}
 */
export function extractEncryptedInput(raw) {
  let value = stripQuotes(String(raw ?? '').trim());
  if (!value) return { value: '', cleaned: false };

  if (looksLikeEncryptedBase64(value)) {
    const compact = collapseWhitespace(value);
    return { value: compact, cleaned: compact !== value };
  }

  if (value.startsWith('{') || value.startsWith('[')) {
    try {
      const parsed = JSON.parse(value);
      const extracted = findEncryptedValue(parsed);
      if (extracted) return { value: extracted, cleaned: true };
    } catch {
      // Fall through — may still be a log block with leading header text.
    }
  }

  if (/Request\s*:/i.test(value) || value.includes(CIPHER_PREFIX) || /^\[[^\]]+\]\s+\w+\s+\S+/m.test(value)) {
    const fromLog = extractFromLogBlock(value);
    if (fromLog) return { value: fromLog, cleaned: true };
  }

  return { value, cleaned: false };
}
