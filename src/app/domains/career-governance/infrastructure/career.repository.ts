import { Injectable } from '@angular/core';
import { ExperienceRole, SkillGroup } from '../domain/career.models';

@Injectable({ providedIn: 'root' })
export class CareerRepository {
  getExperienceTimeline(): readonly ExperienceRole[] {
    return [
      {
        title: 'Lead Software Engineer',
        period: 'Oct 2025 – Present',
        company: 'Packapeer Academy Private Limited',
        location: 'Bengaluru, Karnataka',
        badge: 'Current Role • Managing 21 Engineers',
        highlights: [
          'Own architecture and technical delivery across backend microservices, KrakenD API gateway integrations, and full-stack web applications supporting 2,500–2,800 active daily students/staff and 10,000+ daily web visitors.',
          'Provide direct people management for a 21-member cross-functional engineering team, driving technical mentorship, performance evaluations, Liquibase database standards, and AWS cloud governance.',
          'Architected a distributed event-driven message bus using RabbitMQ (AMQP) with dedicated consumer microservices, orchestrating asynchronous payment requests, student lifecycle state transitions, batch admission intakes, and task queues with resilient retry policies.',
          'Champion AI prompt-driven development (Cursor, LLMs), cutting development lead time by 35%, eliminating repetitive engineering boilerplate, and enabling 2x higher deployment frequency.',
        ],
        stack: [
          'TypeScript',
          'Node.js',
          'React',
          'RabbitMQ',
          'KrakenD',
          'PostgreSQL',
          'Redis',
          'Liquibase',
          'AWS',
          'Docker',
        ],
      },
      {
        title: 'Senior Software Engineer',
        period: 'Aug 2024 – Oct 2025',
        company: 'Packapeer Academy Private Limited',
        location: 'Bengaluru, Karnataka',
        badge: 'Promoted in 12 Months',
        highlights: [
          'Architected automated payment processing with HDFC SmartGateway, processing ₹1–3 Cr in monthly transaction volume with zero payment leakage, and automated ~1,000 monthly facilitation invoices.',
          'Engineered automated admission onboarding and verification pipelines, cutting manual verification turnaround time from 2 days to instantaneous.',
          'Built high-throughput reviewer evaluation platforms using TypeScript, React, Redux Toolkit, PostGraphile (GraphQL), and PostgreSQL, scaling weekly student assessments across multiple campuses.',
          'Developed a real-time support platform featuring WebSockets, Redis caching, and AWS S3 presigned uploads to handle high-concurrency student query routing and media processing.',
        ],
        stack: [
          'HDFC SmartGateway',
          'TypeScript',
          'React',
          'Redux Toolkit',
          'PostGraphile',
          'PostgreSQL',
          'Redis',
          'WebSockets',
          'AWS S3',
        ],
      },
      {
        title: 'Junior Software Engineer',
        period: 'Aug 2023 – Aug 2024',
        company: 'Packapeer Academy Private Limited',
        location: 'Bengaluru, Karnataka',
        badge: 'Core Full-Stack Foundation',
        highlights: [
          'Developed modular, responsive React components and Node.js/Express REST APIs; digitized manual record-keeping into automated management dashboards while resolving critical production bugs.',
        ],
        stack: ['React.js', 'Node.js', 'Express.js', 'REST APIs', 'MongoDB', 'PostgreSQL'],
      },
      {
        title: 'Front-End Developer (Contract)',
        period: 'Jul 2023 – Aug 2023',
        company: 'MAKBIG',
        location: 'Remote',
        badge: 'Contract Delivery',
        highlights: [
          'Collaborated on a 1-month contract to engineer responsive UI views from Figma specifications and refactored real-time chat components in React, resolving state synchronization and mobile viewport bugs.',
        ],
        stack: ['React.js', 'JavaScript (ES6+)', 'CSS3', 'Figma', 'Real-Time Chat'],
      },
    ];
  }

  getSkillGroups(): readonly SkillGroup[] {
    return [
      {
        category: 'Payments & FinTech Infrastructure',
        icon: 'shield',
        subtitle: 'First-principles financial rails, zero-sum ledgers & high-volume reconciliation',
        badgeLabel: 'Flagship Domain • 6 Core Areas',
        spotlight: true,
        skills: [
          {
            name: 'Double-Entry Ledgers, Integer Paise Math & T+1 Settlement',
            level: 97,
            tag: 'Zero-Sum',
          },
          {
            name: 'UPI Central Switch, ISO 8583 & 3-Way Reconciliation',
            level: 95,
            tag: '1,270 TPS',
          },
          {
            name: 'Payment Gateways, Smart Acquirer Routing & AES-256-GCM PCI Vault',
            level: 96,
            tag: '0 PAN Leaks',
          },
          {
            name: 'Real-Time Risk Engines, Ed25519 Device Binding & AST Rules',
            level: 94,
            tag: '<100ms',
          },
          {
            name: 'RBI Mandates (UPI AutoPay, e-NACH), Proration & Dunning',
            level: 95,
            tag: 'Kill-Safe',
          },
          {
            name: 'Production Gateways (HDFC SmartGateway, Razorpay, PayPal)',
            level: 96,
            tag: '₹1–3 Cr/mo',
          },
        ],
      },
      {
        category: 'Architecture & System Design',
        icon: 'layers',
        subtitle: 'High-availability distributed topologies',
        skills: [
          { name: 'Microservices & Event-Driven Architecture (EDA)', level: 96, tag: 'Core' },
          { name: 'System Design (HLD / LLD) & Concurrency', level: 94, tag: 'Author' },
          { name: 'KrakenD API Gateway & BFF Pattern', level: 92 },
          { name: 'Clean Architecture, DDD & Awilix (IoC / DI)', level: 95 },
          { name: 'Database Modeling & In-Memory Caching', level: 93 },
        ],
      },
      {
        category: 'Distributed Backend & Messaging',
        icon: 'cpu',
        subtitle: 'Asynchronous brokers & low-latency APIs',
        skills: [
          { name: 'Node.js & Express.js', level: 96, tag: 'Primary' },
          { name: 'RabbitMQ (AMQP) Message Bus', level: 95, tag: 'Production' },
          { name: 'WebSockets (Socket.IO) & SSE', level: 92 },
          { name: 'PostGraphile (GraphQL) & REST APIs', level: 91 },
          { name: 'HMAC-SHA256 & Idempotency Engines', level: 94 },
        ],
      },
      {
        category: 'Frontend & Modern Web',
        icon: 'code',
        subtitle: 'Reactive, type-safe Atomic UI systems',
        skills: [
          { name: 'TypeScript & JavaScript (ES6+)', level: 96, tag: 'Strict' },
          { name: 'React.js & Next.js App Router', level: 95 },
          { name: 'Angular (Signals, Standalone, DDD + Atomic)', level: 92 },
          { name: 'Redux Toolkit & State Synchronization', level: 93 },
          { name: 'HTML5, SCSS & Bespoke Design Systems', level: 94 },
        ],
      },
      {
        category: 'Databases, Cloud & AI Velocity',
        icon: 'database',
        subtitle: 'Zero-defect storage, DevOps & FinTech',
        skills: [
          { name: 'PostgreSQL, Prisma ORM & MongoDB', level: 94 },
          { name: 'Redis (Caching, Locks & Streams)', level: 93 },
          { name: 'Liquibase Migrations, Docker & AWS (S3, Secrets)', level: 90 },
          { name: 'HDFC SmartGateway, Razorpay & PayPal', level: 96, tag: '₹1-3 Cr/mo' },
          { name: 'AI Prompt-Driven Workflows (Cursor, LLMs)', level: 98, tag: '+35% Speed' },
        ],
      },
    ];
  }
}
