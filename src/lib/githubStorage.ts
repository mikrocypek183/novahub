import { encryptChunk, exportKey, createFileKey, encodeManifest, EncryptedChunk } from './crypto';
import { splitIntoChunks, MAX_CHUNK_BYTES } from './chunking';
export type UploadManifest = { id: string; originalName: string; size: number; chunkSize: number; chunks: { path: string; iv: string }[]; fileKey: string };
export async function prepareUpload(file: File): Promise<{ manifest: UploadManifest; chunks: EncryptedChunk[] }> {
  const key = await createFileKey();
  const rawChunks = splitIntoChunks(await file.arrayBuffer());
  const chunks = await Promise.all(rawChunks.map((part, index) => encryptChunk(key, part, index)));
  const id = crypto.randomUUID();
  const manifest: UploadManifest = { id, originalName: file.name, size: file.size, chunkSize: MAX_CHUNK_BYTES, chunks: chunks.map((chunk, index) => ({ path: `files/${id}/part-${String(index).padStart(6, '0')}.bin`, iv: chunk.iv })), fileKey: await exportKey(key) };
  return { manifest, chunks };
}
export const manifestBytes = (manifest: UploadManifest) => encodeManifest(manifest);
export interface GitHubStorage { upload(path: string, data: ArrayBuffer, message: string): Promise<void>; download(path: string): Promise<ArrayBuffer>; }
