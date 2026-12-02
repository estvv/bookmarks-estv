// Sign-in is the estv single sign-on (auth-estv): no token here, the browser
// sends the estv_session cookie with every API call.
import { goToLogin, logoutUrl, redirectIfSignedOut } from './sso';

const API_BASE = import.meta.env.VITE_API_URL || '/api';

let signedIn = false;
let loginUrl: string | undefined;
let denied = false;

export function isAuthenticated(): boolean {
  return signedIn;
}

// Asks the backend who is signed in. Never redirects.
export async function loadSession(): Promise<'signed-in' | 'signed-out' | 'unavailable'> {
  try {
    const res = await fetch(`${API_BASE}/auth/me`, { credentials: 'same-origin' });
    if (res.ok) {
      signedIn = true;
      return 'signed-in';
    }
    const body = (await res.json().catch(() => null)) as { login?: string } | null;
    if ((res.status === 401 || res.status === 403) && body?.login) {
      loginUrl = body.login;
      denied = res.status === 403;
      return 'signed-out';
    }
  } catch {
    // Network down: same as the server not answering.
  }
  return 'unavailable';
}

// To the sign-in page of auth-estv, back here once signed in.
export function login(): void {
  goToLogin({ login: loginUrl, denied });
}

// Signs out of every estv app.
export function logout(): void {
  window.location.assign(logoutUrl());
}

export { redirectIfSignedOut };
