/**
 * What a link to the app carries besides the UTM tags `appLink` already sets, so the app can
 * store where a sign-up came from (app repo: src/lib/signup/source.ts reads these names):
 *
 * - the ad networks' click IDs from the address the visitor arrived on;
 * - `bm_ref`, the host they came to this site from (the app only ever sees beltmanager.com);
 * - `bm_entry`, the first page of their visit;
 * - the arriving link's own `utm_source`, `utm_medium`, `utm_campaign` and `utm_term`, which
 *   replace the site's (a campaign names the source better than "beltmanager.com"). `utm_content`
 *   stays the call to action that was clicked.
 *
 * Pure: no DOM, so `node --test` can run it. `SignupSource.astro` is the only caller.
 */
export const CLICK_ID_PARAMS = ['gclid', 'gbraid', 'wbraid', 'msclkid', 'fbclid'];
export const CAMPAIGN_PARAMS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term'];

const MAX_LENGTH = 255;
const OWN_HOST = /(^|\.)beltmanager\.com$/;

export interface Visit {
  /** Click IDs and campaign tags from the arriving address. */
  params: Record<string, string>;
  /** The host the visitor came from, when it is not ours. */
  ref?: string;
  /** The first page of the visit: a path, never a query string. */
  entry?: string;
}

/** What one page load can tell: the address bar and the referrer. */
export function readVisit(search: string, referrer: string, pathname: string): Visit {
  const here = new URLSearchParams(search);
  const params: Record<string, string> = {};
  for (const key of [...CLICK_ID_PARAMS, ...CAMPAIGN_PARAMS]) {
    const value = here.get(key)?.trim();
    if (value) params[key] = value.slice(0, MAX_LENGTH);
  }
  const visit: Visit = { params };
  try {
    const host = referrer ? new URL(referrer).hostname.toLowerCase() : '';
    if (host && !OWN_HOST.test(host)) visit.ref = host.slice(0, MAX_LENGTH);
  } catch {
    // not a URL: no referrer
  }
  if (pathname.startsWith('/') && !pathname.startsWith('//')) visit.entry = pathname.slice(0, MAX_LENGTH);
  return visit;
}

/**
 * The earlier page of the same visit wins for everything it knows (first touch); the current
 * page fills in only what the earlier one lacked. With nothing stored, this is the current page.
 */
export function mergeVisit(stored: Visit | null, current: Visit): Visit {
  if (!stored) return current;
  return {
    params: { ...current.params, ...stored.params },
    ref: stored.ref ?? current.ref,
    entry: stored.entry ?? current.entry,
  };
}

/** Anything read back from storage, checked: a tampered value yields null. */
export function parseStoredVisit(raw: string | null): Visit | null {
  if (!raw) return null;
  try {
    const value = JSON.parse(raw);
    if (typeof value !== 'object' || value === null || typeof value.params !== 'object' || value.params === null) return null;
    const params: Record<string, string> = {};
    for (const key of [...CLICK_ID_PARAMS, ...CAMPAIGN_PARAMS]) {
      if (typeof value.params[key] === 'string' && value.params[key]) params[key] = value.params[key].slice(0, MAX_LENGTH);
    }
    return {
      params,
      ref: typeof value.ref === 'string' && value.ref ? value.ref.slice(0, MAX_LENGTH) : undefined,
      entry: typeof value.entry === 'string' && value.entry.startsWith('/') ? value.entry.slice(0, MAX_LENGTH) : undefined,
    };
  } catch {
    return null;
  }
}

/** One app link with the visit added. Any other link is returned unchanged. */
export function decorateAppLink(href: string, visit: Visit): string {
  let url: URL;
  try {
    url = new URL(href);
  } catch {
    return href;
  }
  if (url.origin !== 'https://app.beltmanager.com') return href;
  for (const [key, value] of Object.entries(visit.params)) url.searchParams.set(key, value);
  if (visit.ref) url.searchParams.set('bm_ref', visit.ref);
  if (visit.entry) url.searchParams.set('bm_entry', visit.entry);
  return url.href;
}
