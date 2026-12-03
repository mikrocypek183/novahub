const encoder = new TextEncoder();
const decoder = new TextDecoder();
export type EncryptedChunk = { iv: string; data: ArrayBuffer };
const b64 = (bytes: Uint8Array) => btoa(String.fromCharCode(...bytes));
const bytes = (value: string) => Uint8Array.from(atob(value), c => c.charCodeAt(0));
export async function createFileKey() { return crypto.subtle.generateKey({ name: 'AES-GCM', length: 256 }, true, ['encrypt', 'decrypt']); }
export async function encryptChunk(key: CryptoKey, data: ArrayBuffer, index: number): Promise<EncryptedChunk> {
  const iv = crypto.getRandomValues(new Uint8Array(12));
  return { iv: b64(iv), data: await crypto.subtle.encrypt({ name: 'AES-GCM', iv, additionalData: encoder.encode(`novahub:chunk:${index}`) }, key, data) };
}
export async function decryptChunk(key: CryptoKey, chunk: EncryptedChunk, index: number) {
  return crypto.subtle.decrypt({ name: 'AES-GCM', iv: bytes(chunk.iv), additionalData: encoder.encode(`novahub:chunk:${index}`) }, key, chunk.data);
}
export async function exportKey(key: CryptoKey) { return b64(new Uint8Array(await crypto.subtle.exportKey('raw', key))); }
export async function importKey(value: string) { return crypto.subtle.importKey('raw', bytes(value), 'AES-GCM', true, ['encrypt', 'decrypt']); }
export const encodeManifest = (manifest: unknown) => encoder.encode(JSON.stringify(manifest)).buffer;
export const decodeManifest = (data: ArrayBuffer) => JSON.parse(decoder.decode(data));
