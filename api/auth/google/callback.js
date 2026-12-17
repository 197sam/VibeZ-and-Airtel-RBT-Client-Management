import { googleCallback } from '../../../server/google-auth-vercel.mjs';

export default async function handler(req, res) {
  return googleCallback(req, res);
}
