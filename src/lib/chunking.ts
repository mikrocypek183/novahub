export const MAX_CHUNK_BYTES = 24 * 1024 * 1024;
export function splitIntoChunks(data: ArrayBuffer, size = MAX_CHUNK_BYTES): ArrayBuffer[] {
  const chunks: ArrayBuffer[] = [];
  for (let offset = 0; offset < data.byteLength; offset += size) chunks.push(data.slice(offset, Math.min(offset + size, data.byteLength)));
  return chunks;
}
export function joinChunks(chunks: ArrayBuffer[]): ArrayBuffer {
  const output = new Uint8Array(chunks.reduce((sum, chunk) => sum + chunk.byteLength, 0));
  let offset = 0;
  for (const chunk of chunks) { output.set(new Uint8Array(chunk), offset); offset += chunk.byteLength; }
  return output.buffer;
}
