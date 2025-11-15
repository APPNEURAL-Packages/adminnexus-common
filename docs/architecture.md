# AdminNexus Common Module Architecture

## 1. Purpose
AdminNexus Common exists to encapsulate every cross-cutting capability required by the 76 AdminNexus microservices—configuration, tenant/org awareness, logging, request context, observability, security, error handling, persistence helpers, and messaging abstractions—so that each service can focus on domain-specific behavior. The module ships a consistent set of NestJS modules, providers, decorators, and documentation that promote reliability, operability, and developer ergonomics across the platform.

## 2. Core Responsibilities
- Export ready-to-use NestJS modules (Config, Logger, Context, Http, Security, Messaging, Persistence, etc.) with opinionated defaults.
- Enforce multi-tenant and multi-org invariants through guards, decorators, middleware, and data-access helpers.
- Provide a unified logging, tracing, and observability stack with correlation/tenant metadata baked in.
- Standardize API response envelopes, validation, guards, interceptors, pipes, and filters for HTTP and Kafka integrations.
- Offer a Kafka abstraction layer that handles serialization, tracing propagation, retry/backoff, and schema governance.
- Deliver a hierarchical configuration system that validates env vars, merges overrides, and exposes typed getters.
- Supply persistence utilities for MongoDB (connections, repositories, transactions) plus UUID helpers bridging service boundaries.
- Define common error models, retry strategies, and guidelines for handling failures consistently.
- Document usage patterns, ADRs, and extension guidance for future contributors.

## 3. Non-Goals
- Do not contain domain-specific logic, aggregates, or persistence models owned by individual services.
- Do not perform direct inter-service calls or orchestrate workflows.
- Do not manage deployment, CI/CD pipelines, or infrastructure provisioning.
- Do not hard-code tenant-specific rules; instead, expose configurable policies.
- Do not silently mutate global state without explicit opt-in via module initialization options.

## 4. Principles & Best Practices for Shared Modules
- Maintain strict semantic versioning with clear changelog entries.
- Favor dependency-inversion friendly interfaces over concrete implementations.
- Require configuration injection; avoid singleton globals except AsyncLocalStorage-powered context.
- Keep observability/logging vendor-neutral with adapters for specific providers.
- Ship extensive unit/integration tests, fixtures, and documentation per submodule.
- Provide sensible defaults but always allow microservices to extend or override behavior.
- Enforce security-by-default: sanitized logs, least-privileged tokens, defense-in-depth hooks.
- Document ADRs before introducing breaking or platform-wide behavior changes.

## 5. High-Level Architecture
The module is a monorepo-style package containing subdirectories for each cross-cutting concern. Each subdirectory exports Nest modules (under `packages/`) that microservices import. Modules depend on foundational layers in the following order:

1. **Config Layer**: Loads hierarchical configuration, validates against schema, exposes typed providers.
2. **Context Layer**: Seeds request context (tenant/org/user/correlation IDs) available to downstream components.
3. **Observability Layer**: Logger + tracing modules instrument HTTP/Kafka flows using context data.
4. **Transport Layer**: HTTP helpers (responses, interceptors, filters) and messaging (Kafka abstraction).
5. **Persistence Layer**: Mongo connectors/repositories using tenant-aware context.
6. **Security Layer**: Guards, interceptors, and utilities that rely on config + context.
7. **Error Layer**: Shared error hierarchy and filters to normalize responses.

## 6. Folder Structure Overview

### 6.1 Directory Outline
- `docs/` – Architectural guidance, ADRs, tenant conventions.
- `config/` – Env schema, loaders, secrets integrations, configuration module.
- `context/` – AsyncLocalStorage service, middleware, decorators for tenant/org/user extraction.
- `logging/` – Logger module, factory, interceptors for structured logs.
- `observability/` – Tracing, metrics, OpenTelemetry integrations.
- `http/` – Response builders, filters, interceptors, DTO contracts.
- `validation/` – Pipes, decorators, constraints, validation messages.
- `security/` – Guards, strategies, RBAC interceptors, rate limiting helpers.
- `messaging/` – Kafka abstraction, producer/consumer helpers, schema registry connectors.
- `persistence/` – Mongo modules, repositories, transaction helpers, UUID utilities.
- `errors/` – Error hierarchy, error mapper, retry strategies.
- `testing/` – Shared testing utilities, mocks, fixtures.
- `packages/` – Public Nest modules bundling components per concern.
- `samples/` – Non-code diagrams and integration walkthroughs for adopters.

### 6.2 Directory & File Intent
- `docs/purpose.md`: Vision statement, platform scope.
- `docs/tenant-strategy.md`: Tenant/org resolution strategies, policies for overrides.
- `config/schema.ts`: Joi/Zod schema describing accepted env vars with defaults.
- `config/loaders/`: Source-specific loaders (process env, secret manager, file overrides).
- `config/config.module.ts`: Nest module exposing typed `ConfigService`.
- `context/async-context.service.ts`: Wrapper around AsyncLocalStorage storing request metadata.
- `context/middleware/request-context.middleware.ts`: Hydrates context from incoming requests/events.
- `context/decorators/tenant.decorator.ts`, `org.decorator.ts`, `user.decorator.ts`: Extract context metadata from handlers.
- `logging/logger.module.ts`: Provides logger factory configured per service.
- `logging/interceptors/logging.interceptor.ts`: Logs request/response life cycle with correlation IDs.
- `observability/tracing.module.ts`: Bootstraps OpenTelemetry SDK, resource attributes, exporters.
- `observability/metrics.service.ts`: Exposes counter/histogram utilities with default labels.
- `http/responses/standard-response.builder.ts`: Constructs canonical `{meta,data,error}` envelopes.
- `http/interceptors/response-transform.interceptor.ts`: Applies response envelope automatically.
- `http/filters/http-exception.filter.ts`: Maps errors to consistent HTTP responses.
- `validation/pipes/global-validation.pipe.ts`: Configured class-validator pipe with whitelist, transform, custom messages.
- `validation/decorators/*.ts`: Reusable constraints (e.g., `@IsTenantId`, `@IsUUIDv4`).
- `security/guards/auth.guard.ts`: Validates JWT/session tokens, populates context.
- `security/interceptors/rbac.interceptor.ts`: Applies role- or org-based authorization rules.
- `security/rate-limiter/*.ts`: Helpers for distributed rate limiting keyed by tenant/org.
- `messaging/kafka.module.ts`: Exposes providers for producers/consumers.
- `messaging/producer.factory.ts`: Builds producers that inject tracing headers & standardized envelope.
- `messaging/consumer.handlers.ts`: Base classes that decode payloads, handle retries, track metrics.
- `messaging/contracts/*.md`: Documentation of expected Kafka payload schemas and evolution.
- `persistence/mongo.module.ts`: Configures Mongo connections per tenant or shared cluster.
- `persistence/repositories/base.repository.ts`: Adds tenant scoping, soft deletes, auditing fields.
- `persistence/utils/uuid.util.ts`: Utilities bridging UUID v4, v7, and Mongo ObjectId formats.
- `errors/error-codes.enum.ts`: Canonical list of error codes & severity levels.
- `errors/base-error.ts`: Base class with context metadata and categorization.
- `errors/error-mapper.ts`: Maps internal errors into user-facing API/Kafka errors.
- `errors/retry.strategy.ts`: Configurable retry/backoff policies for transports and persistence.
- `testing/mocks/*.ts`: Shared mocks for logger, config, context, Kafka, Mongo.
- `packages/*.module.ts`: Aggregated modules (e.g., `CommonHttpModule`, `CommonSecurityModule`) used by services.
- `samples/*.md`: Describes sample integrations and reference flows without shipping executable code.

## 7. Multi-Tenant & Multi-Org Considerations
- **Context Propagation**: Tenant ID, org ID, correlation ID, user ID, locale, and feature flags are seeded at ingress (HTTP headers, Kafka message metadata, CRON triggers) and stored in AsyncLocalStorage so downstream components can resolve them without parameter plumbing.
- **Resolution Strategies**: Provide resolvers prioritizing explicit headers, then JWT claims, then default tenant mapping for background tasks. Support custom resolvers per service via module options.
- **Validation**: Guards ensure that required tenant/org context is present before controllers or consumers execute. Validation decorators enforce proper formatting (e.g., alphanumeric, length).
- **Isolation**: Persistence layer automatically scopes queries by tenant/org to prevent data leakage. Kafka topics may be partitioned by tenant or carry tenant metadata for auditability.
- **Configuration Overrides**: Config service supports tiered overrides (global defaults -> environment -> tenant -> org) enabling different rate limits, feature toggles, or endpoints per tenant without code changes.
- **Auditing**: Loggers and metrics include tenant/org labels; audit events are emitted for cross-tenant actions.

## 8. Logging, Tracing, and Observability
- **Logging**: Structured JSON logging via a pluggable backend (Pino, Winston, etc.), enriched with correlation IDs, tenant/org, user, service name, version, and deployment metadata. Logging interceptors capture request lifecycle details, payload sizes, status codes, latency buckets, and error stacks (internal only).
- **Tracing**: OpenTelemetry instrumentation wraps Nest interceptors, Kafka producers/consumers, and Mongo clients. Trace/span IDs propagate through HTTP headers (`traceparent`) and Kafka message headers, capturing tenant metadata as span attributes.
- **Metrics**: Default metrics service exposes counters (requests, errors, retries), histograms (latency, payload size), and gauges (resource health). Standard label set includes service, environment, tenant, org, and route/topic.
- **Observability Hooks**: Provide lifecycle hooks to register custom meters or log enrichers per service. Ensure exporters are configurable (e.g., OTLP, Datadog, Prometheus).

## 9. Request Context Propagation
- Middleware seeds context for HTTP; Kafka consumer base classes seed context from message headers.
- Outgoing HTTP clients and Kafka producers automatically inject context headers (correlation ID, trace IDs, tenant/org) to maintain continuity.
- Context service exposes getters/setters for critical metadata plus `runWithContext` helper for background tasks.
- Provide testing utilities to hydrate context deterministically during unit tests.

## 10. Standardized API Response System
- **Envelope**: All HTTP responses follow `{ meta: { traceId, pagination, timestamp }, data: T | null, error: ErrorEnvelope | null }`.
- **Interceptor**: Response transform interceptor wraps successful handler outputs; bypassed for file/stream responses when explicitly opted out.
- **Error Mapping**: Exceptions are translated into `error` blocks containing `code`, `message`, `details`, `severity`, `referenceId`. Reference IDs align with correlation IDs for supportability.
- **Pagination**: Shared DTOs describe pagination metadata to ensure consistent naming (`page`, `pageSize`, `totalCount`, `hasMore`).
- **Versioning**: Envelope includes API version to aid clients when migrating.

## 11. Validations, Guards, Interceptors, Pipes, Filters
- **Validation Pipes**: Global pipe enforces whitelist, transform, implicit conversion, and sanitization. Custom pipes parse Mongo ObjectIds, UUIDs, dates, and tenant-specific semantics.
- **Decorators**: Provide shared decorators for trim/normalize strings, case enforcement, or referencing config-driven lists (e.g., allowed locales).
- **Guards**: Auth guard validates tokens, populates context. Tenant guard and Org guard ensure membership. Rate-limit guard leverages distributed store keyed by tenant/org.
- **Interceptors**: Logging, response transform, caching, timeout, idempotency, and tracing interceptors share consistent behavior.
- **Filters**: HTTP and Kafka exception filters map internal errors to consistent responses/acks. Filters integrate with error mapper for code translation.

## 12. Kafka Abstraction Layer
- **Producers**: Factory configures Kafka clients with topic registry, serializer/deserializer, tracing, retries, DLQ routing, and tenant metadata injection.
- **Consumers**: Base consumer handles message validation, schema evolution checks, context hydration, automatic commit management, and idempotency keys.
- **Schema Registry**: Contracts directory documents schema versions; validation occurs before publish/after consume.
- **Error Handling**: Retries/backoff policies defined centrally; poison messages route to DLQ with error metadata.
- **Testing Support**: Messaging test utilities provide in-memory harness or mocks for integration tests.

## 13. Configuration System (Env-Based Hierarchical)
- **Sources**: Load defaults from Git-tracked files, override via environment variables, secrets manager entries, and optional tenant/org override files.
- **Validation**: Schema enforces required variables, value ranges, and data types. Failing validation surfaces actionable errors during startup.
- **Namespacing**: Keys organized as `global.*`, `service.*`, `tenant.{id}.*`, `org.{id}.*`. Retrieval API handles fallbacks (`tenant` -> `org` -> `service` -> `global`).
- **Caching**: Config service caches computed results but exposes invalidation hooks when watching secrets or feature flags.
- **Extensibility**: Module options allow services to register custom loaders or override schema segments.

## 14. Mongo & UUID Utilities
- **Connection Management**: Mongo module opens pools per cluster with retry/backoff, TLS, driver instrumentation for tracing. Supports multi-tenant DB or shared DB with tenant-scoped collections.
- **Repositories**: Base repository adds soft delete, audit fields (createdBy, updatedBy, tenantId, orgId), versioning, and query helpers leveraging current context.
- **Transactions**: Helper functions open sessions scoped to tenant operations with convenience wrappers for Nest interceptors or service methods.
- **UUID Utilities**: Support generation of v4 (random), v7 (time-ordered) UUIDs, plus conversion to/from Mongo ObjectIds for compatibility between services.
- **Migrations Support**: Provide guidelines and helpers for running tenant-aware migrations using the shared module.

## 15. Security Considerations
- **Secrets Handling**: Config layer integrates with secrets manager, supports rotation via hooks. Enforce no secrets logged.
- **Auth**: JWT strategy enforces issuer/audience, handles key rotation, verifies tenant/org claims. Provide mutual TLS hooks for service-to-service calls.
- **Input Hardening**: Global validation + sanitization to mitigate injection. Provide encryption utilities for sensitive fields in Mongo.
- **Rate Limiting & Abuse Detection**: Shared guards and metrics detect anomalies per tenant/org.
- **PII Scrubbing**: Logger pipeline redacts configured fields, ensuring compliance.
- **Compliance Documentation**: docs cover regulatory expectations (GDPR, SOC2) for tenant data handling.

## 16. Error Handling Strategy
- **Error Hierarchy**: `BaseError -> (ValidationError, AuthError, TenantError, DependencyError, SystemError, MessagingError)` with standardized properties (code, severity, metadata).
- **Mapping Layer**: HTTP filter and Kafka handler map errors to response envelopes or nack/retry decisions.
- **Retry Policies**: Configurable strategies define when to retry (network/transient errors) vs fail-fast (validation/auth). Policies integrate with messaging and persistence layers.
- **Telemetry**: Errors emit structured logs + metrics counters with severity levels. Reference IDs match correlation IDs.
- **Developer Guidance**: docs include examples of throwing/handling errors, ensuring consistent behavior across services.

## 17. Guidelines for Future Extension
- Follow documented RFC/ADR process before introducing new cross-cutting capabilities.
- Keep public APIs stable; mark experimental modules clearly and avoid breaking changes without major version bump.
- Provide regression tests and documentation updates with each enhancement.
- Ensure new functionality respects multi-tenant/org patterns, configuration hierarchy, and security defaults.
- Evaluate vendor lock-in; implement adapters to keep the common module platform agnostic.
- Maintain changelog + migration guides to help services upgrade smoothly.

---

This document is the canonical reference for building and evolving the AdminNexus Common Module. Future edits should append rationale, ADR references, and testing expectations for any new capabilities introduced.
