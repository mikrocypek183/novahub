import { useState } from 'react';
import { getConfiguredProviders, startOAuth, User } from './lib/auth';
import { GitHubContentsStorage, prepareUpload } from './lib/githubStorage';

export function App() {
  const [theme, setTheme] = useState<'light'|'dark'>('light');
  const [user, setUser] = useState<User|null>(null);
  const [message, setMessage] = useState('Automatyczne dzielenie plików jest aktywne');
  const providers = getConfiguredProviders();
  async function onFile(file?: File) {
    if (!file) return;
    try {
      const token = sessionStorage.getItem('github_token');
      if (!token) throw new Error('Zaloguj się do GitHuba, aby przesyłać pliki.');
      const storage = new GitHubContentsStorage(token);
      const { manifest, chunks } = await prepareUpload(file);
      await Promise.all(chunks.map((chunk, i) => storage.upload(manifest.chunks[i].path, chunk.data, `Upload ${file.name} part ${i + 1}`)));
      await storage.upload(`files/${manifest.id}/manifest.json`, new TextEncoder().encode(JSON.stringify(manifest)).buffer, `Upload ${file.name} manifest`);
      setMessage(`${file.name}: wysłano i podzielono na ${chunks.length} części`);
    } catch (error) { setMessage(error instanceof Error ? error.message : 'Nie udało się przesłać pliku'); }
  }
  if (!user) return <main className="auth"><div className="auth-card"><strong>Udrive</strong><small>Bezpieczny dysk w chmurze</small><h1>Zaloguj się</h1><p>Pliki są szyfrowane w urządzeniu przed wysłaniem do GitHuba.</p><button disabled={!providers.google} onClick={() => startOAuth('google')}>Kontynuuj z Google</button><button className="secondary" disabled={!providers.apple} onClick={() => startOAuth('apple')}>Kontynuuj z Apple / iCloud</button><button className="link" onClick={() => setUser({id:'demo',name:'Tryb demonstracyjny',provider:'google'})}>Tryb demonstracyjny</button></div></main>;
  return <main className={theme}><header><div><strong>Udrive</strong><small>BETA</small></div><input placeholder="Szukaj plików"/><button onClick={() => document.getElementById('file')?.click()}>Prześlij</button><button onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}>◐</button></header><section><aside><h3>UDRIVE</h3><p className="active">Mój dysk</p><p>Udostępnione</p><p>Ostatnie</p><p className="user">{user.name}</p></aside><article><h1>Mój dysk</h1><label className="drop">Upuść plik tutaj lub <span>wybierz z urządzenia</span><input id="file" type="file" onChange={e => onFile(e.target.files?.[0])}/></label><div className="notice">🔒 {message}<small>Pliki większe niż 24 MB są dzielone i scalane przy pobieraniu.</small></div><h2>Wszystkie pliki</h2><div className="files"><div>📁 Projekty <small>12 elementów</small></div><div>📁 Zdjęcia <small>248 elementów</small></div><div>📦 Brand_assets.zip <small>142 MB · 6 części</small></div><div>📄 Prezentacja_Q3.pdf <small>8,4 MB</small></div></div></article></section></main>;
}
