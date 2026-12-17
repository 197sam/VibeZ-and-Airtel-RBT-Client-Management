import { startGoogleAuth } from '../../server/google-auth-vercel.mjs';

export default async function handler(req, res) {
  return startGoogleAuth(req, res);
}
