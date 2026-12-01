import test from 'node:test';
import assert from 'node:assert/strict';
import { decorateAppLink, mergeVisit, parseStoredVisit, readVisit } from '../src/utils/signupSource.ts';

const APP = 'https://app.beltmanager.com/signin?utm_source=beltmanager.com&utm_medium=site&utm_campaign=pricing&utm_content=hero';

test('reads click IDs, campaign tags, the outside referrer and the page', () => {
  const visit = readVisit('?gclid=abc&utm_source=google&utm_medium=cpc&other=x', 'https://www.google.com/search?q=dojo', '/compare/kicksite/');
  assert.deepEqual(visit, { params: { gclid: 'abc', utm_source: 'google', utm_medium: 'cpc' }, ref: 'www.google.com', entry: '/compare/kicksite/' });
});

test('our own site is never the referrer', () => {
  assert.equal(readVisit('', 'https://beltmanager.com/pricing/', '/').ref, undefined);
  assert.equal(readVisit('', 'not a url', '/').ref, undefined);
});

test('the first page of the visit wins', () => {
  const first = readVisit('?gclid=abc', 'https://www.google.com/', '/blog/post/');
  const later = readVisit('?fbclid=zzz', '', '/pricing/');
  assert.deepEqual(mergeVisit(first, later), { params: { gclid: 'abc', fbclid: 'zzz' }, ref: 'www.google.com', entry: '/blog/post/' });
  assert.deepEqual(mergeVisit(null, later), later);
});

test('a tampered stored value is dropped', () => {
  assert.equal(parseStoredVisit('{not json'), null);
  assert.equal(parseStoredVisit('"text"'), null);
  assert.deepEqual(parseStoredVisit(JSON.stringify({ params: { gclid: 'a', evil: 'x' }, ref: 5, entry: 'https://evil.example' })), {
    params: { gclid: 'a' },
    ref: undefined,
    entry: undefined,
  });
});

test('an app link gains the visit; the call to action stays; other links are untouched', () => {
  const visit = { params: { gclid: 'abc', utm_source: 'google', utm_medium: 'cpc' }, ref: 'www.google.com', entry: '/blog/post/' };
  const url = new URL(decorateAppLink(APP, visit));
  assert.equal(url.searchParams.get('gclid'), 'abc');
  assert.equal(url.searchParams.get('utm_source'), 'google');
  assert.equal(url.searchParams.get('utm_medium'), 'cpc');
  assert.equal(url.searchParams.get('utm_campaign'), 'pricing');
  assert.equal(url.searchParams.get('utm_content'), 'hero');
  assert.equal(url.searchParams.get('bm_ref'), 'www.google.com');
  assert.equal(url.searchParams.get('bm_entry'), '/blog/post/');
  assert.equal(decorateAppLink('https://example.com/?a=1', visit), 'https://example.com/?a=1');
  assert.equal(decorateAppLink('https://app.beltmanager.com.evil.example/', visit), 'https://app.beltmanager.com.evil.example/');
});
