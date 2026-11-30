# BeltManager Static Site - Deployment

Live site: https://beltmanager.com (formerly mydojo.software; the old domain 301s here).

## Deploy (primary path): merge to `main`

From 30 Nov 2026 `.github/workflows/deploy.yml` deploys the site on every push to `main` (and on Mondays at
09:00 UTC). A pull request is built first by `.github/workflows/ci.yml` (`npm ci && npm run build`, which runs
`verify-seo.js` and `verify-us-copy.js`).

How the deploy key is kept safe:

- `DEPLOY_KEY` and `SERVER_IP` are secrets of the `production` environment, which only `main` can use. A workflow
  on any other branch gets neither. There are no repo-level secrets.
- The key can only write into `/var/www/beltmanager.com` on the server (`rrsync -wo` in `authorized_keys`): no
  shell and no reading. That is why the rsync destination in the workflow is `/`.

This is what lets the agentbox issue runner work this repo (John's decision, 30 Nov 2026).

## Deploy by hand (fallback)

From the parent `Front-end-sites` repo:

```bash
./deploy.sh beltmanager.com
```

This does a clean build, shows an rsync `--delete` dry-run, deploys to `lightsail:/var/www/beltmanager.com/`, then
checks the live sitemap URL count matches the build. Deploy from an up-to-date `main`, or the next merge puts the
committed version back.

`scripts/sitemap-lastmod.mjs` and `scripts/verify-seo.js` are vendored copies of the shared
`multi-site-documentation` scripts, so a standalone clone builds. Keep them in step with the shared copies.

## Local development

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs dist/
```

Support: support@beltmanager.com
