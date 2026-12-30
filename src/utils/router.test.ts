import test from 'node:test';
import assert from 'node:assert/strict';
import { ALL_ROUTES, matchRoute, normalizePath, ROUTE_CATALOG } from './router';
import {
  buildCareersMailtoUrl,
  INITIAL_CAREERS_VALUES,
  validateCareersForm,
} from './careersForm';

test('normalizePath strips trailing slashes, query strings, and hashes', () => {
  assert.equal(normalizePath('/'), '/');
  assert.equal(normalizePath('/leadership/'), '/leadership');
  assert.equal(normalizePath('/Funds/?tab=status#top'), '/funds');
  assert.equal(normalizePath('about'), '/about');
});

test('matchRoute resolves all ten corporate pages and falls back to Home for unknown paths', () => {
  assert.equal(ALL_ROUTES.length, 10);
  for (const route of ALL_ROUTES) {
    assert.equal(matchRoute(route), route);
    assert.ok(ROUTE_CATALOG[route].documentTitle.includes('Prosperity Growth Partners Ltd.'));
  }
  assert.equal(matchRoute('/non-existent-route'), '/');
});

test('validateCareersForm rejects incomplete submissions and accepts valid profiles', () => {
  const invalid = validateCareersForm(INITIAL_CAREERS_VALUES);
  assert.equal(invalid.isValid, false);
  assert.ok(invalid.errors.fullName);
  assert.ok(invalid.errors.email);
  assert.ok(invalid.errors.about);

  const valid = validateCareersForm({
    fullName: 'Nisha Karki',
    email: 'nisha.karki@example.com',
    areaOfInterest: 'Investment / Analysis',
    profileUrl: 'https://linkedin.com/in/nishakarki',
    about: 'Chartered Accountant with six years of valuation and financial due diligence experience in Kathmandu.',
  });
  assert.equal(valid.isValid, true);
  assert.deepEqual(valid.errors, {});
});

test('buildCareersMailtoUrl targets verified Prosperity Holdings group careers email', () => {
  const url = buildCareersMailtoUrl({
    fullName: 'Nisha Karki',
    email: 'nisha.karki@example.com',
    areaOfInterest: 'Finance & Compliance',
    profileUrl: '',
    about: 'Compliance specialist experienced with SEBON reporting standards.',
  });
  assert.ok(url.startsWith('mailto:careers@prosperityholdings.com.np?'));
  assert.ok(!url.includes('+'));
  assert.ok(url.includes(encodeURIComponent('Finance & Compliance')));
});
