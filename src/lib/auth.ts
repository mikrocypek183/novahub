export type AuthProvider = 'google' | 'apple';
export type User = { id: string; name: string; email?: string; provider: AuthProvider };
export function getConfiguredProviders() { return { google: Boolean(import.meta.env.VITE_GOOGLE_CLIENT_ID), apple: Boolean(import.meta.env.VITE_APPLE_CLIENT_ID) }; }
export function startOAuth(provider: AuthProvider) {
  const clientId = provider === 'google' ? import.meta.env.VITE_GOOGLE_CLIENT_ID : import.meta.env.VITE_APPLE_CLIENT_ID;
  if (!clientId) throw new Error(`Brak konfiguracji logowania ${provider === 'apple' ? 'Apple/iCloud' : 'Google'}.`);
  const redirect = `${window.location.origin}/auth/callback`;
  const url = provider === 'google' ? `https://accounts.google.com/o/oauth2/v2/auth?client_id=${encodeURIComponent(clientId)}&redirect_uri=${encodeURIComponent(redirect)}&response_type=token&scope=openid%20email%20profile` : `https://appleid.apple.com/auth/authorize?client_id=${encodeURIComponent(clientId)}&redirect_uri=${encodeURIComponent(redirect)}&response_type=code&response_mode=fragment&scope=name%20email`;
  window.location.assign(url);
}
