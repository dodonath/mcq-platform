# MCQ Platform

A production-minded, AI-assisted MCQ practice platform for difficult Java, Spring Boot, and SQL
interview questions. The application begins as a Spring Boot modular monolith with a React
frontend and an independently runnable AI worker planned for a later milestone.

## Current status

Milestones 1–2 are implemented:

- Git monorepo structure
- Java 21 Spring Boot backend with Maven Wrapper support
- React, TypeScript, and Vite application shell
- PostgreSQL, Redis, and Kafka local dependency configuration
- Explicit backend module boundaries
- Spring Security foundation, validation, CORS configuration, and Actuator health probes
- Environment-variable configuration with no committed secrets
- Architecture and local-infrastructure documentation

Not implemented yet: authentication, quiz APIs, persistent question catalog, Kafka business
events, AI worker/provider, live LLM calls, cloud resources, or microservice extraction.

## Repository layout

```text
mcq-platform/
├── backend/       Spring Boot modular monolith
├── frontend/      React + TypeScript + Vite client
├── ai-worker/     Reserved for the later independently runnable AI worker
├── infra/
│   ├── local/     Local infrastructure notes
│   └── aws/       Reserved for a later approved deployment milestone
├── docs/          Architecture and operational documentation
└── docker-compose.yml
```

## Architecture

```text
React/Vite -> Spring Boot modular monolith -> PostgreSQL
                                           -> Redis
                                           -> Kafka
```

Read the module ownership, local-dependency, event-reliability, and security decisions in
[docs/architecture.md](docs/architecture.md).

## Prerequisites

- Java 21
- Docker Desktop with Docker Compose v2
- Node.js 22 LTS (includes npm)

## Configuration

Copy `.env.example` values into your terminal, IDE run configuration, or local secret manager.
The backend reads only environment variables; it intentionally does not load a `.env` file.

Required local values are shown in `.env.example`:

```text
DATABASE_URL
DATABASE_USERNAME
DATABASE_PASSWORD
JWT_SECRET
OPENAI_API_KEY
FRONTEND_ORIGIN
KAFKA_BOOTSTRAP_SERVERS
REDIS_HOST
REDIS_PORT
```

`OPENAI_API_KEY` is unused in this phase and must remain server-side when a provider is added.

## Run locally

Start infrastructure only:

```powershell
cd mcq-platform
docker compose up -d
```

Run the backend:

```powershell
cd backend
.\mvnw spring-boot:run
```

Run the frontend in a second terminal:

```powershell
cd frontend
npm install
npm run dev
```

Local addresses:

| Service | Address |
|---|---|
| Frontend | `http://localhost:5173` |
| Backend | `http://localhost:8080` |
| Health | `http://localhost:8080/actuator/health` |
| PostgreSQL | `localhost:5432` |
| Redis | `localhost:6379` |
| Kafka | `localhost:9092` |

## Test and build

```powershell
cd backend
.\mvnw test

cd ..\frontend
npm run build
```

The backend health endpoint test uses in-memory H2 and does not need Docker services. The
frontend build validates TypeScript before Vite produces the static bundle.

## Health and operations baseline

- `GET /actuator/health` is public and tested.
- `GET /actuator/health/liveness` and `/actuator/health/readiness` are enabled.
- Actuator metrics are available at `GET /actuator/metrics` but are protected by the future
  security policy before production.
- Backend database pooling is configured with HikariCP.
- JSON structured console logging is enabled.

## Planned milestones

1. Foundation and local infrastructure — complete
2. Platform skeleton — complete
3. Question catalog
4. Quiz experience
5. Analytics and reporting
6. Kafka reliability layer
7. AI worker and mock LLM provider
8. Security and operational hardening
9. Production packaging and AWS/OpenTofu documentation

## Kafka reliability approach

Kafka is intentionally not used for business events yet. Once asynchronous generation is added,
the project will use a transactional outbox, stable idempotency keys, consumer de-duplication,
partition keys that preserve aggregate ordering, exponential retry topics, dead-letter topics,
and replay procedures. This avoids treating at-least-once Kafka delivery as exactly-once behavior.
