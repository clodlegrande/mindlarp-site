/**
 * PostgREST access to the canonical MindLarp billing database.
 * Server-only: always uses the service-role key, never a browser token.
 */

export class HttpError extends Error {
  status: number;

  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

export function config() {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) throw new HttpError(503, 'Billing database is not configured.');
  return { url: url.replace(/\/$/, ''), key };
}

export async function dbRequest<T>(
  schema: 'public' | 'mindlarp',
  path: string,
  init: RequestInit = {},
): Promise<{ data: T; response: Response }> {
  const { url, key } = config();
  let response: Response;
  try {
    response = await fetch(`${url}/rest/v1/${path}`, {
      ...init,
      headers: {
        apikey: key,
        Authorization: `Bearer ${key}`,
        'Content-Type': 'application/json',
        'Accept-Profile': schema,
        'Content-Profile': schema,
        ...(init.headers ?? {}),
      },
      cache: 'no-store',
    });
  } catch {
    throw new HttpError(503, 'Billing database is temporarily unavailable.');
  }
  const data = (await response.json().catch(() => null)) as T;
  if (!response.ok) {
    throw new HttpError(503, 'Billing database is temporarily unavailable.');
  }
  return { data, response };
}

export async function countRows(schema: 'public' | 'mindlarp', path: string): Promise<number> {
  const { response } = await dbRequest<unknown>(schema, path, {
    method: 'HEAD',
    headers: { Prefer: 'count=exact', Range: '0-0' },
  });
  const count = Number(response.headers.get('content-range')?.split('/')[1] ?? 0);
  return Number.isFinite(count) ? count : 0;
}
