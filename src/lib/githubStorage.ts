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

export class GitHubContentsStorage implements GitHubStorage {
  constructor(private readonly token: string, private readonly owner = import.meta.env.VITE_GITHUB_OWNER, private readonly repo = import.meta.env.VITE_GITHUB_REPO, private readonly branch = import.meta.env.VITE_GITHUB_BRANCH || 'main') {}
  private url(path: string) { return `https://api.github.com/repos/${this.owner}/${this.repo}/contents/${path}`; }
  private base64(data: ArrayBuffer) { const bytes = new Uint8Array(data); let result = ''; const step = 0x8000; for (let i=0;i<bytes.length;i+=step) result += String.fromCharCode(...bytes.subarray(i,i+step)); return btoa(result); }
  async upload(path: string, data: ArrayBuffer, message: string) { const response = await fetch(this.url(path), { method:'PUT', headers:{ Authorization:`Bearer ${this.token}`, Accept:'application/vnd.github+json', 'Content-Type':'application/json' }, body: JSON.stringify({ message, content:this.base64(data), branch:this.branch }) }); if (!response.ok) throw new Error(`GitHub upload failed: ${response.status}`); }
  async download(path: string) { const response = await fetch(this.url(path), { headers:{ Authorization:`Bearer ${this.token}`, Accept:'application/vnd.github.raw+json' } }); if (!response.ok) throw new Error(`GitHub download failed: ${response.status}`); return response.arrayBuffer(); }
}
