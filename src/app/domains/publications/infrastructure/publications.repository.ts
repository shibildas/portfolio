import { Injectable } from '@angular/core';
import { TechnicalPaper } from '../domain/publication.models';

@Injectable({ providedIn: 'root' })
export class PublicationsRepository {
  getPublishedPapers(): readonly TechnicalPaper[] {
    return [
      {
        title:
          'Inside Modern Payments Infrastructure: Building All 4 Financial Rails From First Principles',
        category: 'FinTech & Payments Architecture',
        readTime: '10 min read',
        date: 'Published on Medium',
        summary:
          'Guaranteeing zero-sum double-entry ledger invariants when networks drop, acquirers crash, fraudsters probe, and billing workers get SIGKILLed mid-flight across UPI Switch, Merchant Gateway, Consumer Risk Engine, and RBI Mandates.',
        topics: ['Payments', 'Double-Entry Ledger', 'ISO 8583', 'PCI Vault', 'FinTech'],
        url: 'https://medium.com/@shibildas/inside-modern-payments-infrastructure-building-all-4-financial-rails-from-first-principles-070c43223de8',
        accent: 'emerald',
        featured: true,
      },
      {
        title: 'API Composition Explained: How Microservices Fake an SQL Join (And When It Breaks)',
        category: 'Microservices & API Design',
        readTime: '6 min read',
        date: 'Published on Medium',
        summary:
          'How a single incoming request fans out across independent microservice databases and merges payloads in memory to fake an SQL join—and where latency amplification, partial failures, and the N+1 trap break down at scale.',
        topics: ['API Composition', 'Microservices', 'Fan-Out', 'BFF Pattern', 'System Design'],
        url: 'https://medium.com/@shibildas/api-composition-explained-how-microservices-fake-an-sql-join-and-when-it-breaks-60a12387e239',
        accent: 'cyan',
      },
      {
        title: 'The Saga Pattern Explained: How Microservices Survive Distributed Failures',
        category: 'Distributed Transactions',
        readTime: '6 min read',
        date: 'Published on Medium',
        summary:
          'Moving to database-per-service quietly deletes your ACID ROLLBACK button. Explores how choreography and orchestration Sagas balance forward steps with backward compensating transactions to survive distributed failures without corrupting data.',
        topics: [
          'Saga Pattern',
          'Distributed Systems',
          'Compensating Actions',
          'Microservices',
          'Resilience',
        ],
        url: 'https://medium.com/@shibildas/the-saga-pattern-explained-how-microservices-survive-distributed-failures-5d9fd1138f93',
        accent: 'indigo',
      },
      {
        title:
          'CQRS Explained From First Principles: How a Sales Dashboard Goes From 11 Seconds to 3 Milliseconds',
        category: 'Data Architecture & Scaling',
        readTime: '9 min read',
        date: 'Published on Medium',
        summary:
          'Why high-traffic systems separate write paths from read projections—eliminating lock contention and heavy analytical joins during 20x traffic spikes without hype, jargon, or unnecessary microservices.',
        topics: ['CQRS', 'Read Projections', 'Query Optimization', 'Distributed Systems', 'Backend'],
        url: 'https://medium.com/@shibildas/cqrs-explained-from-first-principles-how-a-sales-dashboard-goes-from-11-seconds-to-3-milliseconds-42ae2f39f4ae',
        accent: 'emerald',
      },
      {
        title: '6 Software Deployment Strategies Every Engineer Should Know',
        category: 'Release Engineering & DevOps',
        readTime: '8 min read',
        date: 'Published on Medium',
        summary:
          'Six ways to route live production traffic when shipping a new release—comparing Recreate, Rolling, Blue-Green, Canary, Shadow, and A/B Testing strategies across blast radius, rollback speed, and operational risk.',
        topics: ['Blue-Green', 'Canary Releases', 'Rolling Deploy', 'Shadow Traffic', 'DevOps'],
        url: 'https://medium.com/@shibildas/6-software-deployment-strategies-every-engineer-should-know-45f3048d98fc',
        accent: 'cyan',
      },
      {
        title: '8 Unwritten Laws of Clean REST API Design',
        category: 'API Design & Engineering Standards',
        readTime: '5 min read',
        date: 'Published on Medium',
        summary:
          'How to design intuitive, predictable REST APIs that developers can use without fighting documentation—covering resource naming, HTTP semantics, status codes, versioning, and enforcing consistency with an AI review skill.',
        topics: ['REST API', 'API Design', 'HTTP Semantics', 'Versioning', 'Best Practices'],
        url: 'https://medium.com/@shibildas/8-unwritten-laws-of-clean-rest-api-design-fda9b06b26d6',
        accent: 'indigo',
      },
      {
        title: 'Concurrency Made Easy: A System Design Guide',
        category: 'System Design & Concurrency',
        readTime: '7 min read',
        date: 'Published on Medium',
        summary:
          'An architectural deep-dive into mastering concurrency in distributed systems—covering multithreading models, race conditions, atomic operations, deadlock avoidance, optimistic vs. pessimistic locking, and patterns for handling massive concurrent spikes.',
        topics: [
          'Concurrency',
          'Distributed Locks',
          'Race Conditions',
          'Thread Safety',
          'System Design',
        ],
        url: 'https://medium.com/@shibildas/concurrency-made-easy-a-system-design-guide-93c7b02f88b9',
        accent: 'emerald',
      },
      {
        title: 'The Internet’s Secret Languages: Exploring Communication Protocols',
        category: 'Network Engineering & Protocols',
        readTime: '6 min read',
        date: 'Published on Medium',
        summary:
          'A rigorous comparative analysis of modern communication protocols powering distributed applications: stateless HTTP/REST, persistent full-duplex WebSockets, binary serialization in gRPC (HTTP/2), and enterprise message brokers (AMQP / MQTT).',
        topics: [
          'HTTP/2',
          'WebSockets',
          'gRPC',
          'AMQP (RabbitMQ)',
          'MQTT',
          'Network Architecture',
        ],
        url: 'https://medium.com/@shibildas/the-internets-secret-languages-exploring-communication-protocols-c8caf80956e4',
        accent: 'cyan',
      },
      {
        title: 'Streamlining Microservices with KrakenD: The Power of API Gateways',
        category: 'Microservices & API Gateways',
        readTime: '6 min read',
        date: 'Published on Medium',
        summary:
          'Production blueprint on deploying stateless KrakenD API Gateways in high-scale microservices architectures. Examines endpoint aggregation, Backend-for-Frontend (BFF) decoupling, rate limiting, and shielding internal services from cascading failures.',
        topics: ['KrakenD', 'API Gateway', 'Microservices', 'BFF Pattern', 'Rate Limiting'],
        url: 'https://medium.com/@shibildas/streamlining-microservices-with-krakend-the-power-of-api-gateways-for-modern-applications-159fe1d89e50',
        accent: 'indigo',
      },
    ];
  }
}
