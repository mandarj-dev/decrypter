/**
 * Pure JS MD5 (RFC 1321). Returns a 16-byte digest as Uint8Array.
 * @param {Uint8Array} data
 * @returns {Uint8Array}
 */
export function md5(data) {
  const bytes = new Uint8Array(data);
  const bitLen = bytes.length * 8;
  const withPad = ((bytes.length + 8) >>> 6) + 1;
  const words = new Uint32Array(withPad * 16);

  for (let i = 0; i < bytes.length; i++) {
    words[i >> 2] |= bytes[i] << ((i % 4) * 8);
  }
  words[bytes.length >> 2] |= 0x80 << ((bytes.length % 4) * 8);
  words[withPad * 16 - 2] = bitLen >>> 0;
  words[withPad * 16 - 1] = Math.floor(bitLen / 0x100000000) >>> 0;

  let a0 = 0x67452301;
  let b0 = 0xefcdab89;
  let c0 = 0x98badcfe;
  let d0 = 0x10325476;

  const F = (x, y, z) => (x & y) | (~x & z);
  const G = (x, y, z) => (x & z) | (y & ~z);
  const H = (x, y, z) => x ^ y ^ z;
  const I = (x, y, z) => y ^ (x | ~z);
  const rotl = (x, n) => (x << n) | (x >>> (32 - n));

  const T = new Int32Array(65);
  for (let i = 1; i <= 64; i++) {
    T[i] = Math.floor(Math.abs(Math.sin(i)) * 0x100000000) | 0;
  }

  const S = [
    7, 12, 17, 22, 7, 12, 17, 22, 7, 12, 17, 22, 7, 12, 17, 22,
    5, 9, 14, 20, 5, 9, 14, 20, 5, 9, 14, 20, 5, 9, 14, 20,
    4, 11, 16, 23, 4, 11, 16, 23, 4, 11, 16, 23, 4, 11, 16, 23,
    6, 10, 15, 21, 6, 10, 15, 21, 6, 10, 15, 21, 6, 10, 15, 21,
  ];

  for (let i = 0; i < words.length; i += 16) {
    let a = a0;
    let b = b0;
    let c = c0;
    let d = d0;

    for (let j = 0; j < 64; j++) {
      let f;
      let g;
      if (j < 16) {
        f = F(b, c, d);
        g = j;
      } else if (j < 32) {
        f = G(b, c, d);
        g = (5 * j + 1) % 16;
      } else if (j < 48) {
        f = H(b, c, d);
        g = (3 * j + 5) % 16;
      } else {
        f = I(b, c, d);
        g = (7 * j) % 16;
      }

      const temp = d;
      d = c;
      c = b;
      b = (b + rotl((a + f + T[j + 1] + words[i + g]) | 0, S[j])) | 0;
      a = temp;
    }

    a0 = (a0 + a) | 0;
    b0 = (b0 + b) | 0;
    c0 = (c0 + c) | 0;
    d0 = (d0 + d) | 0;
  }

  const out = new Uint8Array(16);
  const state = [a0, b0, c0, d0];
  for (let i = 0; i < 4; i++) {
    out[i * 4] = state[i] & 0xff;
    out[i * 4 + 1] = (state[i] >>> 8) & 0xff;
    out[i * 4 + 2] = (state[i] >>> 16) & 0xff;
    out[i * 4 + 3] = (state[i] >>> 24) & 0xff;
  }
  return out;
}
