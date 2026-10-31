import { Injectable } from '@angular/core';
import { SystemProject } from '../domain/system-project.models';

@Injectable({ providedIn: 'root' })
export class SystemsCatalogRepository {
  getAllSystems(): readonly SystemProject[] {
    return [
      {
        id: 'relay-queue',
        title: 'RelayQueue',
        subtitle: 'High-Throughput Asynchronous Event Relay & Webhook Gateway',
        category: 'DISTRIBUTED',
        badge: 'Flagship Open-Source System',
        metrics: '99.98% SLA • p99 Latency Telemetry',
        description:
          'Enterprise shock-absorber and asynchronous webhook gateway engineered for zero data-loss delivery. Features constant-time HMAC-SHA256 verification, Redis-backed idempotency deduplication, exponential backoff with Full Jitter, and 1-click Dead-Letter Queue (DLQ) replay.',
        architectureHighlights: [
          'Timing-safe cryptographic verification (crypto.timingSafeEqual) eliminating side-channel attacks',
          'Full Jitter Exponential Backoff preventing thundering-herd retry storms on recovering downstream nodes',
          'Pluggable dual storage engine: Upstash Redis distributed cluster + zero-config singleton fallback',
          'Real-time Developer Cockpit tracking p50 / p95 / p99 latencies and live webhook simulation',
        ],
        tech: [
          'TypeScript',
          'Next.js 15',
          'Upstash Redis',
          'HMAC-SHA256',
          'Distributed Systems',
          'AbortController',
        ],
        github: 'https://github.com/shibildas/RelayQueue',
        featured: true,
      },
      {
        id: 'amqp-bus',
        title: 'Distributed AMQP Message Bus',
        subtitle: 'Event-Driven Microservices & Task Orchestration Core',
        category: 'DISTRIBUTED',
        badge: 'Packapeer Production Core',
        metrics: '2,800+ Daily Active Users • Zero Lost Events',
        description:
          'Architected a distributed event-driven message bus using RabbitMQ (AMQP) with dedicated consumer microservices. Orchestrates asynchronous payment requests, student lifecycle state transitions, batch admission intakes, and scheduled task queues.',
        architectureHighlights: [
          'Decoupled producer/consumer topology using RabbitMQ topic and direct exchanges',
          'Clean Architecture with Awilix Inversion of Control (IoC) dependency injection container',
          'Dead-letter exchanges (DLX) and resilient retry policies for transient downstream failures',
          'Structured observability and correlation-ID tracing with Winston logging',
        ],
        tech: [
          'RabbitMQ (AMQP)',
          'TypeScript',
          'Node.js',
          'Awilix (IoC)',
          'PostgreSQL',
          'Docker',
          'Winston',
        ],
        featured: true,
      },
      {
        id: 'hdfc-payment-engine',
        title: 'Automated Payment & Invoicing Engine',
        subtitle: 'High-Volume Financial Processing & Tax Reconciliation',
        category: 'FINTECH',
        badge: 'Mission-Critical FinTech',
        metrics: '₹1–3 Cr / Month • ~1,000 Auto-Invoices/mo',
        description:
          'Architected end-to-end automated payment processing integrated with HDFC SmartGateway, handling ₹1–3 Crore in monthly transaction volume with zero payment leakage and instantaneous reconciliation.',
        architectureHighlights: [
          'Idempotent webhook reconciliation ensuring zero duplicate charges or dropped state updates',
          'Automated generation and dispatch of ~1,000 monthly facilitation tax invoices',
          'Reduced manual admission verification turnaround from 2 days to instantaneous real-time',
          'Strict ACID database transaction boundaries with Liquibase schema governance',
        ],
        tech: [
          'HDFC SmartGateway',
          'Node.js',
          'TypeScript',
          'PostgreSQL',
          'Liquibase',
          'Redis',
          'REST APIs',
        ],
      },
      {
        id: 'reviewer-platform',
        title: 'High-Throughput Reviewer Evaluation Platform',
        subtitle: 'Multi-Campus Technical Assessment & GraphQL Engine',
        category: 'FULLSTACK',
        badge: 'High-Concurrency Platform',
        metrics: 'Multi-Campus Scale • Real-Time Sync',
        description:
          'Built a high-throughput technical evaluation and grading platform enabling senior reviewers to conduct live assessments, automated rubric scoring, and cohort analytics across multiple campuses.',
        architectureHighlights: [
          'High-performance GraphQL API layer powered by PostGraphile and PostgreSQL',
          'Reactive state management with Redux Toolkit for complex real-time evaluation workflows',
          'Integrated real-time support engine with WebSockets (Socket.IO) and AWS S3 presigned media uploads',
        ],
        tech: [
          'TypeScript',
          'React.js',
          'Redux Toolkit',
          'PostGraphile (GraphQL)',
          'PostgreSQL',
          'Socket.IO',
          'AWS S3',
        ],
      },
    ];
  }
}
