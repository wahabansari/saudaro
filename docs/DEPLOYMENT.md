# SAUDARO: running, structure and deployment plan

This is the one guide for people who want to run, understand or deploy the project. Local running in more detail is in [LOCAL_RUN.md](LOCAL_RUN.md); every environment variable is in [ENVIRONMENT_VARIABLES.md](ENVIRONMENT_VARIABLES.md).

SAUDARO is a B2B import and export marketplace. Sellers list products (with type-specific fields, a rich description and PDF certificates); buyers browse the catalog, save products to a wishlist and (in later releases) request quotations.

## 1. What is in the repository

```text
apps/
  frontend/web               Next.js 15 (App Router, React 19, TypeScript) website
  backend/api-gateway        The only server the browser talks to: GraphQL (/graphql) and seller REST (/rest/*)
  backend/services/
    identity-service         Sign-up, sign-in, tokens (port 4001)
    company-service          Companies and memberships (port 4002)
    catalog-service          Menus, categories, products, sellers, documents (port 4003)
packages/                    Shared TypeScript: api-contracts (request/response shapes and the listing field
                             definitions), authentication, database-utils, error-handling, logger, service-kit, ...
infrastructure/              Dockerfile, monitoring configs
scripts/                     db:bootstrap / db:migrate / db:seed, key generation, dev launcher
docs/                        Documentation (this file, architecture, API, testing)
```

How the pieces talk:

```text
Browser ──► api-gateway ──► identity-service ─┐
   (CORS,        │  ──► company-service ──────┼─► PostgreSQL (one schema and one login role per service)
   JWT)          └──► catalog-service ────────┘
```

- The browser sends the user's access token to the gateway. The gateway verifies it, then calls a service with its own short-lived **service token** plus the user's token (`x-user-token`). Services check both.
- Each service owns a PostgreSQL schema (`identity`, `company`, `catalog`) with a runtime role that can only touch its own tables and a separate migrator role that changes the schema.
- The website keeps a few per-browser working lists (RFQs, quotations, wishlist, profile) in the browser's local storage, separate for every account. Listings, store profiles and documents are stored on the server.

### What users can do today

- Sign up, sign in (you land on Home and see a profile icon with your initials), and sign out.
- **Header profile menu**: My profile, My listings, My wishlist, My store, Company profile, Documents, Verification, Settings. All of these pages need a signed-in user; a signed-out visitor is sent to the sign-in page and back afterwards.
- **Add a listing** (`/products/new`): choose what you sell first (category), and the form shows that product type's fields (rice asks for variety and broken percentage, pink salt for grade and particle size, and so on). The description uses a rich-text editor. Up to five price tiers, Incoterm, lead time, packing, payment terms, certifications. The first listing also creates your store profile.
- **My listings** (`/products`): your listings only. Click a title to open the product page with all the information. Edit, publish or hide a listing; delete it from the edit page.
- **Documents**: upload PDF certificates to a listing (edit page). Each file shows its status (checking, uploading, uploaded, rejected with the reason) and awaits review.
- There is **no sample content**. The catalog, exporters list and home page show only what real users added.

RFQs, quotations, negotiations and tracking are still client-side only in this release; their pages explain that there is nothing yet and are not backed by a server.

## 2. Run it locally

Requirements: Node 22, Docker Desktop.

```powershell
npm install
npm run stack:up              # creates .env with local keys, builds and starts Postgres, the services and the gateway
npm run dev -w @saudaro/web   # the website on http://localhost:3000
```

Without Docker (services run with tsx against a Postgres you provide):

```powershell
npm run db:bootstrap          # roles and schemas (needs DATABASE_ADMIN_URL)
npm run db:migrate            # every service's migrations
npm run db:seed               # menus, categories and Incoterms only. No products.
npm run dev                   # gateway + services + website
```

Checks: `npm test` (all packages and services), `npm run test -w @saudaro/web` (website), `npm run typecheck`, `npm run lint`.

### Local URLs

| What | Local address |
| --- | --- |
| Website | http://localhost:3000 |
| Gateway GraphQL | http://localhost:4000/graphql |
| Gateway seller REST | http://localhost:4000/rest/... (needs a bearer token) |
| Gateway health | http://localhost:4000/health/live and /health/ready |
| Identity / company / catalog | http://localhost:4001 / 4002 / 4003 (internal; not for the browser) |
| PostgreSQL | localhost:5432 (database `saudaro_marketplace`) |
| Jaeger / Prometheus | http://localhost:16686 / http://localhost:9090 |

Docker-internal names (`postgres`, `identity-service`, `company-service`, `catalog-service`, `otel-collector`) only exist inside the Docker network.

## 3. Keys and secrets you need

Generate signing keys with `npm run keys:generate` (it prints them; `npm run stack:init` writes a local `.env` for you). In production put every value in your platform's secret store; never commit them.

| Variable | Used by | What it is |
| --- | --- | --- |
| `AUTH_SIGNING_JWK` | identity-service | Private Ed25519 key that signs user access and refresh tokens. Secret. |
| `GATEWAY_SIGNING_JWK` | api-gateway | Private key that signs the gateway's service-to-service tokens. Secret. |
| `AUTH_PUBLIC_JWKS` | gateway, identity, company, catalog | Public keys (JWKS) used to verify tokens. Include the old public key while rotating. |
| `DATABASE_URL` | each service | Connection string for that service's runtime role (`identity_svc`, `company_svc`, `catalog_svc`). |
| `DATABASE_ADMIN_URL` | db-init job only | Superuser connection used once to create roles and schemas. Do not give it to services. |
| `IDENTITY_SVC_PASSWORD`, `COMPANY_SVC_PASSWORD`, `CATALOG_SVC_PASSWORD` | db-init, services | Passwords of the runtime roles. |
| `IDENTITY_MIGRATOR_PASSWORD`, `COMPANY_MIGRATOR_PASSWORD`, `CATALOG_MIGRATOR_PASSWORD` | db-init | Passwords of the migrator roles. |
| `POSTGRES_USER`, `POSTGRES_PASSWORD`, `POSTGRES_DB` | Postgres container | Only when you run Postgres from `docker-compose.yml`. |
| `CORS_ORIGINS` | api-gateway | Comma-separated list of website origins allowed to call the gateway. Exact match, no wildcard. |
| `IDENTITY_SERVICE_URL`, `COMPANY_SERVICE_URL`, `CATALOG_SERVICE_URL` | api-gateway | Where the gateway reaches each service. |
| `COMPANY_SERVICE_URL` | identity-service | Identity asks company about memberships. |
| `NEXT_PUBLIC_API_URL` | website (build time) | Public address of the gateway, e.g. `https://api.example.com`. Baked into the website build. |
| `GRAPHQL_MAX_DEPTH`, `GRAPHQL_MAX_COMPLEXITY`, `LOG_LEVEL`, `TRUST_PROXY`, `RATE_LIMIT_*` | api-gateway | Limits and logging. Set `TRUST_PROXY` correctly when behind a load balancer so rate limits see real client IPs. |
| `OTEL_EXPORTER_OTLP_ENDPOINT` | all backend services | Optional tracing collector. |

No third-party API keys are needed yet (no payment, email or map provider is wired in).

## 4. Local address to live address

Locally everything is on `localhost` over plain HTTP. When it is live, put TLS in front and change these:

| Setting | Local | Live example |
| --- | --- | --- |
| Website address | `http://localhost:3000` | `https://www.example.com` |
| `NEXT_PUBLIC_API_URL` (website build) | `http://localhost:4000` | `https://api.example.com` |
| `CORS_ORIGINS` (gateway) | `http://localhost:3000,http://127.0.0.1:3000` | `https://www.example.com` (add `https://example.com` if used) |
| `IDENTITY_SERVICE_URL` etc. (gateway) | `http://identity-service:4001` (Docker) or `http://127.0.0.1:4001` | Internal service DNS names, e.g. `http://identity-service.internal:4001`. Never expose these publicly. |
| `DATABASE_URL` | `postgres://catalog_svc:...@postgres:5432/saudaro_marketplace` | Managed Postgres host with `?sslmode=require` and strong passwords |
| Published ports | `127.0.0.1:4001..4003`, `5432`, `16686`, `9090` | Do not publish. Only the gateway (through your TLS proxy) and the website are public. |

Because `NEXT_PUBLIC_API_URL` is compiled into the website, change it and rebuild the website whenever the API address changes.

## 5. Deployment plan

1. **Infrastructure**
   - A managed PostgreSQL 16 or newer (or the Postgres container with a persistent volume and backups).
   - A container host or VMs for four backend processes (gateway, identity, company, catalog) and a Node host for the website (or a static/Node platform such as Vercel).
   - A TLS terminating proxy or load balancer in front of the gateway and the website. For uploads allow request bodies up to 12 MB on `/rest/*` and a timeout of at least 30 seconds.
2. **Secrets**: run `npm run keys:generate`; store the keys and the six database passwords in the secret store. Create a different set for each environment.
3. **Build**
   - Backend images: `docker build -f infrastructure/docker/Dockerfile --target runtime --build-arg SERVICE=<api-gateway|identity-service|company-service|catalog-service> .`
   - Database job image: the same Dockerfile with `--target tools`.
   - Website: build from the repository root (it uses the shared `packages/api-contracts`): `NEXT_PUBLIC_API_URL=https://api.example.com npm run build -w @saudaro/web`, then `npm run start -w @saudaro/web` (port 3000) behind the proxy.
4. **Database**: run the job once per release, before the new services start: `npm run db:bootstrap && npm run db:migrate && npm run db:seed`. Migrations are forward-only and safe to repeat. `db:seed` only fills the menus, categories and Incoterms when empty; it never creates products. `db:seed -- --force` is blocked in production on purpose.
5. **Start order**: database job, identity, company, catalog, gateway, website. Check `/health/ready` on each.
6. **Smoke test** (about five minutes): sign up, sign in (lands on Home with initials), add a listing, see it in My listings and in the catalog, open it, upload a PDF, sign out and confirm `/products` redirects to sign-in.
7. **Operations**: nightly database backups and a tested restore; ship logs and the OpenTelemetry traces; alert on gateway 5xx and on database connections; rotate signing keys by publishing the new public key in `AUTH_PUBLIC_JWKS` first, then switching the private key; run `npm run db:purge` on a schedule to remove expired sessions.
8. **Release flow**: CI runs lint, type checks and tests; build images; deploy to staging; run the smoke test; promote the same images to production. Roll back by redeploying the previous images (migrations are additive, so older code keeps working).

Note: the Docker build is validated by CI; check the first CI run after you change the Dockerfile.

## 6. How uploads are made safe

Documents are a major attack surface, so they go through several layers.

In the browser: only `.pdf` files up to 10 MB, the first bytes must be `%PDF-`, and every file shows its state (checking, uploading with progress, uploaded or rejected with the reason). Removing a file asks for confirmation.

On the server (catalog-service, which does not trust the browser):

- Must be sent as `application/pdf`, at most 10 MB, signed in, and only to your own listing; at most 20 files per listing.
- The content is inspected before anything is stored: it must start with `%PDF-` and end with a proper trailer; encrypted PDFs are refused; it is scanned for JavaScript, automatic actions (`OpenAction`, `AA`), launch actions, external links (`URI`, `GoToR`), submit forms, embedded files and rich media. Obfuscated names (`#6a` escapes) and compressed streams are decoded and checked too.
- The file name is cleaned (no paths, no odd characters); the file's SHA-256 is stored and the same file cannot be attached twice to a listing.
- Files are stored as bytes in the database, never on a web-reachable folder, and start as **pending review**.
- Downloading needs a signed-in user and is always sent as an attachment with `Content-Type: application/pdf`, `X-Content-Type-Options: nosniff` and `Content-Security-Policy: sandbox`, so a browser never renders or runs it on our origin.

The rich-text description is sanitised on the server with a small allowlist (headings, bold, italic, lists, quotes, links with `rel="noopener noreferrer nofollow"`); scripts, event handlers, images, iframes and `javascript:` links are removed.

Other protections: the gateway allows only listed origins (CORS), rate-limits callers, limits GraphQL depth and cost, and verifies the token on every `/rest` call; services re-check ownership so one user can never edit or download another user's listing or file.

## 7. Known gaps before a public launch

- Document review (marking files verified) has no admin screen yet; files stay "awaiting review".
- Add a malware scanner (for example ClamAV) in front of the document store if files will be shared widely.
- Email verification and password reset need an email provider key.
- RFQs, quotations, negotiations, tracking and customs documents need server-side services; today they are browser-only.
- Move large documents to object storage (S3 compatible) if volumes grow; the database store is fine for early use.
