# Payment Retry Engine

A payment processing and retry system built with Django REST Framework, Celery, and RabbitMQ. It includes a React operations dashboard for payments, retry status, gateway attempts, idempotency testing, and system architecture.

The project demonstrates idempotent API requests, asynchronous task processing, scheduled retries, payment attempt tracking, API documentation, monitoring, and containerized deployment.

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
# Production Deployment

This project is deployed using a distributed cloud architecture, where each infrastructure component is hosted on a managed platform similar to a real-world production environment.

| Component | Platform |
|-----------|----------|
| Django REST API | Render |
| Celery Worker and Beat | Render |
| PostgreSQL Database | Neon |
| RabbitMQ Message Broker | CloudAMQP |

## Live API

```
https://payment-retry-engine-web.onrender.com/
```

## Swagger Documentation

```
https://payment-retry-engine-web.onrender.com/api/schema/swagger/
```

## Production Architecture

```text
Client
  |
  v
Django REST API -> Payment Service -> Payment Gateway
                         |                  |
                         +---- PostgreSQL <-+
                               payments, idempotency keys,
                               attempts, and retry times

Celery Beat (every minute)
  | publishes retry_due_payments
  v
RabbitMQ -> Celery Worker -> find due RETRYING payments in PostgreSQL
                   |
                   +-> publish retry_payment_task(payment_id)
                            |
                            v
                       RabbitMQ -> Celery Worker
                                      |
                                      v
                         PaymentService.retry_payment()
                                      |
                         Gateway attempt and database update
```

## Cloud Infrastructure

### Render

- Hosts the Django REST API, Celery Worker, and Celery Beat services defined in `render.yaml`
- Serves the Swagger documentation
- Automatic deployments from GitHub
- Runs asynchronous and scheduled payment retries

### Neon

- Managed PostgreSQL database
- SSL-enabled database connections
- Production-grade cloud database

### CloudAMQP

- Managed RabbitMQ broker
- Secure AMQPS connection
- Reliable asynchronous message delivery

## Deployment Highlights

- Dockerized application
- Multi-service cloud deployment
- Managed PostgreSQL with Neon
- Managed RabbitMQ using CloudAMQP
- Distributed background task processing
- Automatic scheduled payment retries
- Environment-based configuration
- Secure SSL database and broker connections
- Production-ready deployment using GitHub integration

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

### Monitoring

Application metrics are exposed using Prometheus.

Custom metrics include:

* Total payments created
* Successful payments
* Failed payments
* Retry count
* Payments waiting for retry
* Gateway latency
* Payment processing duration

Metrics endpoint:

```
/metrics
```

---

### Grafana Dashboard

Prometheus metrics can be visualized through Grafana when those services are configured. The current Docker Compose setup does not start Prometheus or Grafana.

Typical dashboards include:

* Total payments
* Successful payments
* Failed payments
* Retry statistics
* Gateway latency
* Payment processing duration
* Requests per second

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

The database and RabbitMQ are configured through the root `.env` file and may be managed external services. Prometheus and Grafana are not started by the current `docker-compose.yml`.

---

## Architecture

```
Payment request
  -> Django REST API
  -> PaymentService checks idempotency and creates payment
  -> Mock gateway processes the payment
  -> PostgreSQL stores payment, attempt, and status

Celery Beat (every minute)
  -> RabbitMQ: retry_due_payments
  -> Worker scans PostgreSQL for due RETRYING payments
  -> RabbitMQ: retry_payment_task(payment_id), one per payment
  -> Worker calls PaymentService.retry_payment()
  -> Gateway is retried and PostgreSQL is updated
```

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

### Monitoring

* Prometheus
* Grafana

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

## Observability

The project includes production-inspired observability.

Metrics collected include:

* Payment creation count
* Successful transactions
* Failed transactions
* Retry count
* Processing duration
* Gateway latency

These metrics are scraped by Prometheus and visualized using Grafana dashboards.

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
* Production-style backend design
