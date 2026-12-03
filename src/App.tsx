import { useState } from 'react';
import { prepareUpload } from './lib/githubStorage';
export function App() {
  const [theme, setTheme] = useState<'light'|'dark'>('light');
  const [message, setMessage] = useState('Automatyczne dzielenie plików jest aktywne');
  async function onFile(file?: File) { if (!file) return; const { manifest, chunks } = await prepareUpload(file); setMessage(`${file.name}: zaszyfrowano i podzielono na ${chunks.length} części (${manifest.chunkSize / 1024 / 1024} MB limitu)`); }
  return <main className={theme}><header><div><strong>Udrive</strong><small>BETA</small></div><input placeholder="Szukaj plików"/><button onClick={() => document.getElementById('file')?.click()}>Prześlij</button><button onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}>◐</button></header><section><aside><h3>UDRIVE</h3><p className="active">Mój dysk</p><p>Udostępnione</p><p>Ostatnie</p></aside><article><h1>Mój dysk</h1><label className="drop">Upuść plik tutaj lub <span>wybierz z urządzenia</span><input id="file" type="file" onChange={e => onFile(e.target.files?.[0])}/></label><div className="notice">🔒 {message}<small>Pliki większe niż 24 MB są dzielone i scalane przy pobieraniu.</small></div><h2>Wszystkie pliki</h2><div className="files"><div>📁 Projekty <small>12 elementów</small></div><div>📁 Zdjęcia <small>248 elementów</small></div><div>📦 Brand_assets.zip <small>142 MB · 6 części</small></div><div>📄 Prezentacja_Q3.pdf <small>8,4 MB</small></div></div></article></section></main>;
}
