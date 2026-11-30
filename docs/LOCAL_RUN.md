# Run SAUDARO locally

The backend runs in Docker. The frontend runs on your machine with Node. Nothing here supersedes another document; it is the single run guide, and the root README links to it.

## One-time setup

1. Install and start **Docker Desktop**.
2. Install Node 22 and the dependencies: `npm install`.

## Start everything

```powershell
npm run stack:up
npm run dev -w @saudaro/web
```

- `npm run stack:up` creates `.env` with local signing keys on the first run (it never overwrites an existing `.env`), then builds and starts Postgres, the database setup job, the identity service, the company service and the API gateway.
- `npm run dev -w @saudaro/web` starts the frontend. Open http://localhost:3000.

Stop the backend with `npm run stack:down`. Follow the backend logs with `npm run stack:logs`.

## Local URLs

| What | URL or connection | Notes |
| --- | --- | --- |
| Frontend (Next.js) | http://localhost:3000 | Run with `npm run dev -w @saudaro/web` |
| API gateway, GraphQL | http://localhost:4000/graphql | The only endpoint the browser uses |
| API gateway health | http://localhost:4000/health/live | Also `/health/ready` |
| Identity service | http://localhost:4001 | Health `/health/live`, public keys `/.well-known/jwks.json` |
| Company service | http://localhost:4002 | Health `/health/live` |
| Catalog service | http://localhost:4003 | Health `/health/live`. Serves the public site content: header menus, categories, products, price tiers, exporters. The database job loads only the menus, categories and Incoterms (`npm run db:seed`). There are no sample products: listings appear when users add them (`-- --force` wipes the catalog and is for development only). |
| PostgreSQL (admin) | `postgres://admin:root123@localhost:5432/saudaro_marketplace` | Superuser, for tools only |
| PostgreSQL (identity app role) | `postgres://identity_svc:identity_svc_dev_pass@localhost:5432/saudaro_marketplace` | Schema `identity` |
| PostgreSQL (identity migrator) | `postgres://identity_migrator:identity_migrator_dev_pass@localhost:5432/saudaro_marketplace` | Schema `identity` |
| PostgreSQL (company app role) | `postgres://company_svc:company_svc_dev_pass@localhost:5432/saudaro_marketplace` | Schema `company` |
| PostgreSQL (company migrator) | `postgres://company_migrator:company_migrator_dev_pass@localhost:5432/saudaro_marketplace` | Schema `company` |
| Jaeger (traces) | http://localhost:16686 | |
| Prometheus | http://localhost:9090 | |
| Redis (optional) | `localhost:6379` | Only with `docker compose --profile messaging up -d` |
| RabbitMQ (optional) | `localhost:5672`, management http://localhost:15672 | Only with the `messaging` profile |

Inside Docker the services reach each other by name: `postgres:5432`, `identity-service:4001`, `company-service:4002`, `otel-collector:4318`.

The database passwords above are local development defaults from `docker-compose.yml`. Override them in `.env` (`POSTGRES_PASSWORD`, `IDENTITY_SVC_PASSWORD` and so on) before the first `stack:up`.

## Check that it works

- http://localhost:4000/health/live returns a success response.
- http://localhost:4000/graphql answers GraphQL requests.
- Sign up at http://localhost:3000/register, log in at http://localhost:3000/login, then create a company on the onboarding page.

## Troubleshooting

- **"Cannot reach the SAUDARO server"**: the gateway is not running. Run `docker compose ps`, then `npm run stack:logs`.
- **Database job failed**: run `docker compose logs db-init`. After fixing the cause, run `docker compose up -d --build db-init identity-service company-service`.
- **Reset everything, including the database**: `docker compose down -v`, then `npm run stack:up`.
- **Keys changed**: delete `.env`, run `npm run stack:init`, then `npm run stack:down` and `npm run stack:up`. Existing sessions stop working.
