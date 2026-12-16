import { execFileSync } from 'node:child_process';
import { setTimeout as delay } from 'node:timers/promises';

const stagingOrigin = 'https://amara-lodging-migration-staging.rob-boehmer.workers.dev';
const productionOrigin = 'https://amara-lodging.es';

export function releaseTarget(env) {
  if (env.GITHUB_REPOSITORY !== 'RSB1305/amara' ||
      !['push', 'workflow_dispatch'].includes(env.GITHUB_EVENT_NAME)) {
    throw new Error('Only a trusted push or manual branch run can deploy.');
  }
  if (env.GITHUB_REF === 'refs/heads/staging') return 'staging';
  if (env.GITHUB_REF === 'refs/heads/main') return 'production';
  throw new Error('No deployment target for this ref.');
}

export async function verifyOrigin(target, request = fetch) {
  const staging = target === 'staging';
  const origin = staging ? stagingOrigin : productionOrigin;
  const get = (path) => request(origin + path, { redirect: 'manual', signal: AbortSignal.timeout(10000) });
  const home = await get('/en');
  await home.body?.cancel();
  if (staging) {
    const location = new URL(home.headers.get('location') ?? '/', origin);
    if (![302, 303, 307].includes(home.status) || location.protocol !== 'https:' ||
        !location.hostname.endsWith('.cloudflareaccess.com')) {
      throw new Error('Anonymous staging traffic must redirect to Cloudflare Access.');
    }
    return;
  }
  if (home.status !== 200 || !home.headers.has('content-security-policy') ||
      home.headers.get('x-robots-tag')?.includes('noindex')) {
    throw new Error('Production homepage or headers are unhealthy.');
  }
  const guest = await get('/en/guest-guide/lounis');
  await guest.body?.cancel();
  const access = new URL(guest.headers.get('location') ?? '/', origin);
  if (guest.status !== 302 || access.origin !== origin || access.pathname !== '/en/guest-guide/access' ||
      access.searchParams.get('reason') !== 'session' || !guest.headers.get('cache-control')?.includes('no-store')) {
    throw new Error('Production guest access check failed.');
  }
}

function deploy(target) {
  if (!process.env.CLOUDFLARE_ACCOUNT_ID || !process.env.CLOUDFLARE_API_TOKEN) {
    throw new Error('Configure CLOUDFLARE_ACCOUNT_ID and CLOUDFLARE_API_TOKEN for ' + target + '.');
  }
  const { GITHUB_REF: ref, GITHUB_SHA: sha } = process.env;
  const git = (...args) => execFileSync('git', args, { encoding: 'utf8' }).trim();
  if (git('rev-parse', 'HEAD') !== sha || git('ls-remote', 'origin', ref).split(/\s/)[0] !== sha) {
    throw new Error('Release revision is no longer the current branch tip.');
  }
  const environment = target === 'staging' ? '--env=staging' : '--env=';
  const run = (args, stdio) => execFileSync('wrangler', [...args, environment], {
    encoding: 'utf8', stdio
  });
  const bindings = JSON.parse(run(['secret', 'list', '--format', 'json'], ['ignore', 'pipe', 'inherit']));
  if (target === 'production') {
    for (const name of ['LODGIFY_API_KEY', 'AEMET_API_KEY', 'AMARA_EXPERIENCE_SESSION_SECRET']) {
      if (!bindings.some((binding) => binding.name === name)) throw new Error('Missing Worker secret ' + name);
    }
  }
  run(['deploy', '--keep-vars', '--message', 'AMARA ' + sha], 'inherit');
}

if (import.meta.main) {
  const target = releaseTarget(process.env);
  if (target === 'staging') await verifyOrigin(target);
  deploy(target);
  for (let attempt = 1; ; attempt++) {
    try {
      await verifyOrigin(target);
      console.log('Worker HTTP checks passed for ' + target + '.');
      break;
    } catch (error) {
      if (attempt === 5) throw error;
      await delay(5000);
    }
  }
}
