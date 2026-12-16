import assert from 'node:assert/strict';
import { test } from 'node:test';
import { releaseTarget, verifyOrigin } from '../../scripts/deploy-workers.mjs';

test('only the two trusted branch refs can deploy and each has one target', () => {
  const push = { GITHUB_REPOSITORY: 'RSB1305/amara', GITHUB_EVENT_NAME: 'push', GITHUB_REF: 'refs/heads/main' };
  assert.equal(releaseTarget(push), 'production');
  assert.equal(releaseTarget({ ...push, GITHUB_REF: 'refs/heads/staging' }), 'staging');
  assert.equal(releaseTarget({ ...push, GITHUB_EVENT_NAME: 'workflow_dispatch' }), 'production');
  for (const change of [
    { GITHUB_EVENT_NAME: 'pull_request' }, { GITHUB_EVENT_NAME: 'pull_request_target' },
    { GITHUB_REF: 'refs/tags/main' }, { GITHUB_REF: 'refs/heads/another' }, { GITHUB_REPOSITORY: 'fork/amara' }
  ]) assert.throws(() => releaseTarget({ ...push, ...change }));
});

test('staging must challenge anonymous visitors through Cloudflare Access', async () => {
  await verifyOrigin('staging', async () => Response.redirect('https://team.cloudflareaccess.com/cdn-cgi/access/login/'));
  await assert.rejects(verifyOrigin('staging', async () => new Response('open')));
  await assert.rejects(verifyOrigin('staging', async () => Response.redirect('https://example.com/')));
});

test('live must serve a public homepage and protect the private guest document', async () => {
  const home = () => new Response(null, { headers: { 'Content-Security-Policy': "default-src 'self'" } });
  const guest = () => new Response(null, { status: 302, headers: {
    Location: '/en/guest-guide/access?reason=session', 'Cache-Control': 'no-store, private'
  } });
  await verifyOrigin('production', async (url) => url.endsWith('/en') ? home() : guest());
  await assert.rejects(verifyOrigin('production', home));
  await assert.rejects(verifyOrigin('production', async () => new Response('bad', { status: 502 })));
});
