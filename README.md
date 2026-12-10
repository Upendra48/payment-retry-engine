# Payment Retry Engine

A portfolio project demonstrating payment orchestration and automatic retries with Django REST Framework, Celery, RabbitMQ, and PostgreSQL. It includes a React + TypeScript dashboard for creating and inspecting payments, retry status, gateway attempts, and idempotency behavior.

The gateway is simulated: requests do not charge a real payment method.

> **Demo and security note:** The payment API currently allows unauthenticated access to payment endpoints. Use synthetic data only; this deployment is for demonstration, not production payment processing.

## Frontend

The React + TypeScript frontend lives in [`payment-retry-frontend/`](./payment-retry-frontend/) and is built with Vite.

The dashboard includes:

- Payment overview and recent transactions
- Payment creation with an editable idempotency key
- Retry queue and gateway attempt history
- Idempotency testing lab
- System architecture diagram
- Backend connection status and frontend API settings

To run it locally:

```bash
cd payment-retry-frontend
npm ci
```

Create `payment-retry-frontend/.env` and set the API URL:

```env
VITE_API_BASE_URL=https://payment-retry-engine-web.onrender.com/
```

For a local backend, use `http://localhost:8000/` instead. Then start the frontend:

```bash
npm run dev
```

The development server is available at `http://localhost:5173`. Configure the backend to allow this origin in `CORS_ALLOWED_ORIGINS`. Frontend `.env` files are ignored by Git. Do not put secrets in Vite environment variables because they are included in browser code.

Other frontend commands: `npm run build` and `npm run lint`.

---
## Current Deployment

| Component | Platform |
|-----------|----------|
| Django REST API | Render |
| Celery Worker | Railway |
| Celery Beat scheduler | Railway |
| PostgreSQL database | Neon |
| RabbitMQ broker | CloudAMQP |

## Live API

```
https://payment-retry-engine-web.onrender.com/
```

## Swagger Documentation

```
https://payment-retry-engine-web.onrender.com/api/schema/swagger/
```

## Cloud Infrastructure

### Render

- Hosts the Django REST API and Swagger documentation.
- Deploys the API from the GitHub repository.

### Railway

- Runs the Celery Worker and the single Celery Beat scheduler as separate services.
- Both services use the same application code, Neon database, and CloudAMQP broker as the API.

### Neon PostgreSQL

- Stores payment records, idempotency keys, gateway attempts, and retry schedules.
- The database is the source of truth for payment state.

### CloudAMQP

- Hosts the managed RabbitMQ broker.
- Celery connects over AMQPS; the broker transports task messages between Beat and workers.

### Deployment notes

- The API, Worker, and Beat require consistent production environment variables.
- Database and broker credentials are configured as platform secrets, not committed to this repository.
- This is a portfolio/demo deployment; it is not hardened for real payment data.

---

## Features

### Payment Processing

* Create payment requests through REST APIs
* Simulated payment gateway integration
* Automatic payment status management
* Payment attempt history
* UUID-based payment identifiers

---

### Idempotency Support

Duplicate payment requests are prevented using idempotency keys.

Submitting the same request with the same key replays the existing payment. Reusing the key with different payment details returns a conflict instead of creating a second payment.

---

### Automatic Retry Engine

Failed payments are retried automatically using an exponential backoff strategy.

Features include:

* Retry policy service
* Configurable retry limits
* Scheduled retry execution
* Automatic retry queue
* Retry history tracking
* Celery workers for asynchronous execution
* Celery Beat for scheduled retries

---

### Payment Gateway Simulation

A mock payment gateway simulates real-world payment responses.

It randomly generates:

* Successful payments
* Temporary failures
* Permanent failures
* Gateway latency
* Transaction IDs

This allows testing retry logic without requiring an actual payment provider.

---

### Payment Attempt Tracking

Every gateway interaction is stored.

Each attempt records:

* Attempt number
* Status
* Response code
* Response message
* Gateway transaction ID
* Processing duration

This provides complete payment auditability.

### Payment and Gateway Statuses

The mock gateway returns one of these outcomes:

| `GatewayOutcome` | Meaning |
|------------------|---------|
| `SUCCESS` | The gateway approved the payment. |
| `TIMEOUT` | The gateway did not respond in time. |
| `SERVER_ERROR` | The gateway encountered a server-side error. |
| `CARD_DECLINED` | The payment was declined by the card issuer. |

Payment records use these statuses:

| `PaymentStatus` | Meaning |
|-----------------|---------|
| `PENDING` | The payment has been created but not processed. |
| `PROCESSING` | The payment is currently being processed. |
| `RETRYING` | A retry is scheduled after a retryable failure. |
| `SUCCESS` | The payment completed successfully. |
| `FAILED` | The payment failed permanently or exhausted its retries. |

Each gateway attempt is recorded with an `AttemptStatus` of `SUCCESS` or `FAILED`.

---

### REST API

Implemented endpoints include:

```
POST   /api/payments/
GET    /api/payments/
GET    /api/payments/{id}/
GET    /api/payments/{id}/attempts/
GET    /api/payments/analytics/
```

---

### Payment Listing

Supports production-style querying.

Features:

* Pagination
* Filtering
* Ordering
* Searching

Examples:

```
GET /api/payments/

GET /api/payments/?status=SUCCESS

GET /api/payments/?status=FAILED

GET /api/payments/?customer_email=user@example.com

GET /api/payments/?ordering=-created_at

GET /api/payments/?search=user@example.com
```

---

### API Documentation

Interactive OpenAPI documentation generated using DRF Spectacular.

Available through:

```
/api/schema/swagger/
```

---

### Metrics

The Django API exposes Prometheus-format metrics at:

```text
/metrics
```

Custom metrics cover payment outcomes, retries, gateway latency, and processing duration. Prometheus and Grafana are not started by the current Docker Compose configuration and are not part of the deployed services; connect an external Prometheus instance to scrape `/metrics` if you want dashboards.

---

### Background Processing

Asynchronous tasks are handled using Celery.

Tasks include:

* Retrying failed payments
* Scheduling retry jobs
* Queue processing

---

### Containerized Development

The current Docker Compose configuration runs the Django API, Celery worker, and Celery Beat.

Services:

* `web` - Django API
* `worker` - Celery task worker
* `beat` - scheduled Celery tasks

The database and RabbitMQ are not provisioned by this Compose file. Configure their connection URLs in the root `.env` and make sure those services are reachable from the containers.

---

## Architecture

The architecture has three flows: processing the initial request, discovering payments due for retry, and executing each retry.

### 1. Request lifecycle

```text
Client -> Django REST API -> Payment Service -> Mock Payment Gateway
                                  |
                                  +-> PostgreSQL
                                      payment, idempotency key,
                                      attempt, and status
```

The client submits the amount, customer details, and an idempotency key. The API validates the request and applies the idempotency rules: reusing a key with the same request returns the original payment, while using it with different payment details returns a conflict. The Payment Service creates the payment and idempotency record, calls the mock gateway, and stores the gateway response as an attempt.

The payment status reflects the result:

* `SUCCESS` - the payment completed.
* `RETRYING` - the failure can be retried; the next retry time is stored.
* `FAILED` - the failure is permanent or the retry limit has been reached.

### 2. Scheduled retry discovery

```text
Celery Beat -- every minute --> RabbitMQ --> Celery Worker --> PostgreSQL
                                                    |
                                                    +-- retry_payment_task(payment_id)
                                                        for each due payment --> RabbitMQ
```

Celery Beat publishes `retry_due_payments` every minute. RabbitMQ queues the scheduled task for a Celery Worker. The worker finds `RETRYING` payments whose `next_retry_at` is due. For each one, it queues a `retry_payment_task(payment_id)` message back to RabbitMQ.

### 3. Retry execution

```text
RabbitMQ -> Celery Worker -> Retry Service -> Mock Payment Gateway
                                  |
                                  +-> PostgreSQL
                                      new attempt, status,
                                      and next retry time
```

The worker consumes each retry message and loads the payment by ID. The retry logic calls the mock gateway again and records a new attempt in PostgreSQL. If another retry is appropriate, the payment stays in `RETRYING` with an updated `next_retry_at`; Celery Beat can discover it in a later run. A successful attempt sets the status to `SUCCESS`, while a permanent failure or exhausted retry limit sets it to `FAILED`.

### Deployed retry smoke test

The deployed flow was verified with the mock gateway: a test payment received two simulated `503` responses, then a `200` response on its third attempt. The payment record ended in `SUCCESS`. Gateway outcomes are random, so a new test payment may have a different sequence.

---

## Tech Stack

### Backend

* Python 3.12
* Django
* Django REST Framework

### Database

* PostgreSQL
* Neon PostgreSQL (Production)

### Task Queue

* Celery
* RabbitMQ
* CloudAMQP
* Celery Beat

### Metrics and dashboards

* Django Prometheus integration exposes `/metrics`.
* Prometheus scraping and Grafana dashboards are optional and are not deployed by this repository.

### API Documentation

* DRF Spectacular

### Frontend

* React
* TypeScript
* Vite
* React Router
* TanStack Query
* Tailwind CSS

### Filtering

* django-filter

### Containerization

* Docker
* Docker Compose
* Render
* Railway

---

## Project Structure

```
.
├── payment-retry-frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── hooks/
│   │   ├── pages/
│   │   └── services/
│   └── package.json
├── src/
│   ├── apps/
│   │   ├── common/
│   │   ├── payments/
│   │   └── users/
│   ├── config/
│   └── manage.py
├── deploy/
├── docs/
├── docker-compose.yml
└── Dockerfile
```

---

## Core Design Patterns

The project is organized using a service-oriented architecture.

Key components include:

* Service Layer
* DTO (Data Transfer Objects)
* Retry Policy abstraction
* Payment Gateway abstraction
* Background task processing
* Repository usage through Django ORM
* Idempotency pattern
* Exponential Backoff algorithm

---

## Development Setup

### Backend

The root `docker-compose.yml` starts the API, worker, and Beat services. Create a root `.env` with the backend settings and connection URLs required by Django, PostgreSQL, and RabbitMQ. Do not commit credentials.

At minimum, configure these variables with your own local secret and reachable service URLs:

```env
SECRET_KEY=<local-only Django secret>
DEBUG=True
ALLOWED_HOSTS=localhost,127.0.0.1,web
DATABASE_URL=<PostgreSQL connection URL>
CELERY_BROKER_URL=<AMQP connection URL>
CELERY_RESULT_BACKEND=rpc://
```

`docker-compose.yml` does not start PostgreSQL or RabbitMQ; start them separately or use reachable managed services. Never use real payment or customer data with this demo.

```bash
git clone https://github.com/Upendra48/payment-retry-engine.git
cd payment-retry-engine
docker compose up --build
```

The API is available at `http://localhost:8000`. The web container runs migrations on startup.

Useful backend URLs:

```
API:     http://localhost:8000/
Swagger: http://localhost:8000/api/schema/swagger/
```

### Frontend

In another terminal:

```bash
cd payment-retry-frontend
npm ci
```

Set `VITE_API_BASE_URL` in `payment-retry-frontend/.env` as described in the [Frontend](#frontend) section, then run `npm run dev`.

---

## Future Improvements

Potential production enhancements include:

* Multiple payment gateway providers
* Webhook processing
* Circuit breaker implementation
* Distributed locking for retries
* Redis caching
* Dead Letter Queue (DLQ)
* API rate limiting
* Email notifications
* Kubernetes deployment
* CI/CD pipeline
* Structured logging
* OpenTelemetry tracing
* Multi-currency support
* Role-based access control

---

## What This Project Demonstrates

This project demonstrates practical backend engineering concepts including:

* REST API development
* Clean architecture principles
* Service-oriented design
* Idempotent payment processing
* Background job execution
* Scheduling with Celery Beat
* Retry mechanisms with exponential backoff
* API documentation
* Monitoring and observability
* Containerized development
* Production-inspired backend design
