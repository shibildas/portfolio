import { Injectable } from '@angular/core';
import { TechnicalPaper } from '../domain/publication.models';

@Injectable({ providedIn: 'root' })
export class PublicationsRepository {
  getPublishedPapers(): readonly TechnicalPaper[] {
    return [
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
