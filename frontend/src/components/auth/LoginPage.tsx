import { useEffect } from 'react';
import { login } from '../../utils/auth';

// Sign-in is on auth-estv, shared by every estv app: this page only sends the
// browser there.
export function LoginPage() {
  useEffect(() => {
    login();
  }, []);
  return null;
}
