# Architecture

## Current implementation scope

Milestones 1 and 2 establish a modular-monolith foundation. Quiz delivery, question
catalog persistence, Kafka events, authentication, AI generation, and cloud deployment are
deliberately not implemented yet.

```text
React + TypeScript + Vite
           |
           | REST (planned application APIs)
           v
Spring Boot modular monolith
 identity | quiz | question-catalog | analytics | admin-review | shared
           |
           +-- PostgreSQL: system of record
           +-- Redis: rate-limit/cache boundary
           +-- Kafka: asynchronous integration boundary
                    |
                    +-- future independently runnable AI worker
```

## Module rules

- `identity` will own users, credentials, roles, and authentication.
- `quiz` will own quiz assembly, attempts, scoring, and history.
- `questioncatalog` will own questions, topics, approval states, and inventory.
- `analytics` will own weak-topic and learner-performance calculations.
- `adminreview` will own reports, review decisions, and audit actions.
- `shared` owns cross-cutting API conventions, configuration, security, and later event contracts.

Modules must communicate through explicit interfaces and DTOs. They must not reach into each
other's repositories or tables directly. This allows later extraction without first coupling
the monolith internally.

## Local dependencies

Docker Compose supplies PostgreSQL, Redis, and a single-node Kafka broker only. The frontend
and Spring Boot application run on the host during normal local development.

## Event reliability direction

Kafka is reserved for asynchronous workflows, beginning with AI question-generation jobs. The
future design will use a transactional outbox, idempotency keys, consumer-side processed-event
records, versioned messages, retry topics, dead-letter topics, and correlation IDs. The system
will assume at-least-once delivery, not distributed exactly-once delivery across Kafka and
PostgreSQL.

## Security posture in this phase

Spring Security is present with a stateless configuration and explicit CORS origin. Public APIs
are temporarily permitted because authentication is not yet implemented. Secrets are supplied
only through environment variables; no `.env` file is loaded by Spring Boot.
