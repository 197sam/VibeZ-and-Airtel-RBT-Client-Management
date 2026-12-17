import { googleSession } from '../../../server/google-auth-vercel.mjs';

export default async function handler(req, res) {
  return googleSession(req, res);
}
