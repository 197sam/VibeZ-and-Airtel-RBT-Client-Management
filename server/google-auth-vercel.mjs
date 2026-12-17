import {
  randomBytes,
  createHash,
  createCipheriv,
  createDecipheriv
} from 'node:crypto';

const id = process.env.GOOGLE_CLIENT_ID;
const secret = process.env.GOOGLE_CLIENT_SECRET;
const cookieSecret = process.env.OAUTH_COOKIE_SECRET;

const origin = (
  process.env.APP_ORIGIN ||
  'https://vibez-airtel.vercel.app'
).replace(/\/+$/, '');

const callback = origin + '/api/auth/google/callback';

const STATE = 'rbt_oauth_state';
const TICKET = 'rbt_oauth_ticket';

function validate() {
  if (!id || !secret || !cookieSecret) {
    throw new Error('Missing OAuth environment variables');
  }

  if (!origin.startsWith('https://')) {
    throw new Error('Production HTTPS origin required');
  }
}

const rand = () => randomBytes(32).toString('base64url');

function key() {
  return createHash('sha256').update(cookieSecret).digest();
}

function seal(data, purpose) {
  const iv = randomBytes(12);
  const cipher = createCipheriv('aes-256-gcm', key(), iv);

  cipher.setAAD(Buffer.from(purpose));

  const encrypted = Buffer.concat([
    cipher.update(JSON.stringify(data), 'utf8'),
    cipher.final()
  ]);

  return Buffer.concat([
    iv,
    cipher.getAuthTag(),
    encrypted
  ]).toString('base64url');
}

function unseal(value, purpose) {
  try {
    if (!value || value.length > 4096) return null;

    const buffer = Buffer.from(value, 'base64url');
    if (buffer.length < 29) return null;

    const decipher = createDecipheriv(
      'aes-256-gcm',
      key(),
      buffer.subarray(0, 12)
    );

    decipher.setAAD(Buffer.from(purpose));
    decipher.setAuthTag(buffer.subarray(12, 28));

    const data = JSON.parse(
      Buffer.concat([
        decipher.update(buffer.subarray(28)),
        decipher.final()
      ]).toString('utf8')
    );

    return typeof data.expires === 'number' &&
      data.expires > Date.now() ? data : null;

  } catch {
    return null;
  }
}

function cookie(name, value, age = 300) {
  return `${name}=${value}; HttpOnly; Secure; SameSite=Lax; Path=/api/auth/google; Max-Age=${age}`;
}

function getCookie(req, name) {
  return req.headers.cookie
    ?.split(';')
    .map(s => s.trim())
    .find(s => s.startsWith(name + '='))
    ?.slice(name.length + 1);
}

function move(res, to, cookies = []) {
  res.setHeader('Location', to);
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('Referrer-Policy', 'no-referrer');

  if (cookies.length) {
    res.setHeader('Set-Cookie', cookies);
  }

  res.statusCode = 302;
  res.end();
}

function json(res, status, data, cookies = []) {
  res.setHeader('Content-Type', 'application/json');
  res.setHeader('Cache-Control', 'no-store');

  if (cookies.length) {
    res.setHeader('Set-Cookie', cookies);
  }

  res.statusCode = status;
  res.end(JSON.stringify(data));
}

function fail(res) {
  return move(
    res,
    origin + '/airtel/login?google_error=1',
    [
      cookie(STATE, '', 0),
      cookie(TICKET, '', 0)
    ]
  );
}

export async function startGoogleAuth(req, res) {
  if (req.method !== 'GET') {
    return json(res, 405, { error: 'Method not allowed' });
  }

  try {
    validate();

    const state = rand();
    const verifier = rand();

    const challenge = createHash('sha256')
      .update(verifier)
      .digest('base64url');

    const encrypted = seal({
      state,
      verifier,
      expires: Date.now() + 300000
    }, STATE);

    const params = new URLSearchParams({
      client_id: id,
      redirect_uri: callback,
      response_type: 'code',
      scope: 'openid email profile',
      state,
      code_challenge: challenge,
      code_challenge_method: 'S256',
      prompt: 'select_account'
    });

    return move(
      res,
      'https://accounts.google.com/o/oauth2/v2/auth?' + params,
      [
        cookie(STATE, encrypted),
        cookie(TICKET, '', 0)
      ]
    );

  } catch (error) {
    console.error('OAuth start:', error.message);
    return fail(res);
  }
}

export async function googleCallback(req, res) {
  if (req.method !== 'GET') {
    return json(res, 405, { error: 'Method not allowed' });
  }

  try {
    validate();

    const url = new URL(req.url, origin);
    const state = url.searchParams.get('state');
    const code = url.searchParams.get('code');

    const saved = unseal(
      getCookie(req, STATE),
      STATE
    );

    if (
      url.searchParams.has('error') ||
      !saved ||
      !state ||
      saved.state !== state ||
      typeof saved.verifier !== 'string' ||
      !code
    ) {
      throw new Error('Invalid OAuth request');
    }

    const response = await fetch(
      'https://oauth2.googleapis.com/token',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded'
        },
        body: new URLSearchParams({
          code,
          client_id: id,
          client_secret: secret,
          redirect_uri: callback,
          grant_type: 'authorization_code',
          code_verifier: saved.verifier
        })
      }
    );

    if (!response.ok) {
      throw new Error('Google token exchange failed');
    }

    const token = await response.json();

    if (!token.access_token) {
      throw new Error('Missing access token');
    }

    const profile = await fetch(
      'https://openidconnect.googleapis.com/v1/userinfo',
      {
        headers: {
          Authorization: 'Bearer ' + token.access_token
        }
      }
    );

    if (!profile.ok) {
      throw new Error('Google profile request failed');
    }

    const user = await profile.json();

    if (!user.sub || !user.email || user.email_verified !== true) {
      throw new Error('Verified email required');
    }

    const ticket = seal({
      name: user.name || user.email,
      email: user.email,
      sub: user.sub,
      expires: Date.now() + 120000
    }, TICKET);

    return move(
      res,
      origin + '/airtel/google-callback',
      [
        cookie(STATE, '', 0),
        cookie(TICKET, ticket, 120)
      ]
    );

  } catch (error) {
    console.error('OAuth callback:', error.message);
    return fail(res);
  }
}

export async function googleSession(req, res) {
  if (req.method !== 'POST') {
    return json(res, 405, { error: 'Method not allowed' });
  }

  try {
    validate();

    if (req.headers.origin !== origin) {
      return json(res, 403, { error: 'Invalid origin' });
    }

    const user = unseal(
      getCookie(req, TICKET),
      TICKET
    );

    if (!user || !user.sub || !user.email) {
      return json(
        res,
        401,
        { error: 'Google session expired' },
        [cookie(TICKET, '', 0)]
      );
    }

    return json(
      res,
      200,
      {
        name: user.name,
        email: user.email
      },
      [cookie(TICKET, '', 0)]
    );

  } catch (error) {
    console.error('OAuth session:', error.message);

    return json(
      res,
      500,
      { error: 'Google authentication failed' },
      [cookie(TICKET, '', 0)]
    );
  }
}
