import { Injectable, inject, signal } from '@angular/core';
import { TerminalLogBlock } from '../domain/shell.models';
import { SoundEngineService } from '../../../core/audio/sound-engine.service';

@Injectable({ providedIn: 'root' })
export class CommandShellFacade {
  private readonly sound = inject(SoundEngineService);

  readonly terminalOpen = signal(false);
  readonly quickCommands = [
    'whoami',
    'impact',
    'architecture',
    'stack',
    'projects',
    'papers',
    'contact',
    'clear',
  ] as const;

  readonly terminalOutput = signal<TerminalLogBlock[]>([
    {
      lines: [
        'SHIBIL DAS — Distributed Systems & DDD/Atomic Shell v3.0.0',
        'Type "help" to list available commands, or click a quick-command pill below.',
      ],
      isAccent: true,
    },
  ]);

  toggleTerminal(): void {
    this.sound.play('click');
    this.terminalOpen.update((open) => !open);
  }

  closeTerminal(): void {
    if (this.terminalOpen()) {
      this.terminalOpen.set(false);
    }
  }

  executeCommand(rawInput: string): void {
    const raw = rawInput.trim();
    if (!raw) return;
    this.sound.play('click');
    const cmd = raw.toLowerCase();
    let lines: string[] = [];

    switch (cmd) {
      case 'help':
        lines = [
          'Available Commands:',
          '  whoami        -> Executive summary & leadership scope',
          '  impact        -> Key production metrics & scale achievements',
          '  architecture  -> Inspect this portfolio’s DDD + Atomic Design structure',
          '  stack         -> Technical skills & architecture repertoire',
          '  projects      -> Flagship distributed systems & repositories',
          '  papers        -> Published system design guides on Medium',
          '  contact       -> Direct email, phone & social links',
          '  clear         -> Clear terminal output',
        ];
        break;
      case 'whoami':
        lines = [
          'Shibil Das T P — Senior Backend Engineer, Payments (ex-Lead @ Packapeer Academy, Bengaluru)',
          '• Direct people management for a 21-member cross-functional engineering team.',
          '• Progressed from Junior -> Senior -> Lead Engineer in 3+ years.',
          '• Specializes in TypeScript, Node.js, React, RabbitMQ (AMQP), KrakenD, PostgreSQL & Redis.',
        ];
        break;
      case 'impact':
        lines = [
          '• 21 Engineers Managed: Mentorship, RFCs, Liquibase standards & AWS governance.',
          '• ₹1–3 Cr/mo Processed: HDFC SmartGateway integration with automated reconciliation.',
          '• 10,000+ Daily Visitors & 2,800+ Daily Active Students/Staff.',
          '• 35% Lead Time Reduction: AI prompt-driven engineering workflows (2x deploy velocity).',
        ];
        break;
      case 'architecture':
      case 'ddd':
        lines = [
          'Portfolio Architecture: Domain-Driven Design (DDD) + Brad Frost Atomic UI',
          '• Bounded Contexts: identity | architecture-lab | systems-catalog | publications | career-governance | command-shell',
          '• Atomic UI Hierarchy: atoms/ -> molecules/ -> organisms/ -> templates/ -> pages/',
          '• Zero Tailwind Dependency: 100% bespoke SCSS tokens, glassmorphism & Canvas topology.',
        ];
        break;
      case 'stack':
        lines = [
          '• Architecture: Microservices, Event-Driven (EDA), DDD, KrakenD API Gateway, Awilix IoC',
          '• Languages/UI: TypeScript, JavaScript, React.js, Next.js, Angular, Redux Toolkit',
          '• Backend/Messaging: Node.js, Express, RabbitMQ (AMQP), WebSockets, PostGraphile GraphQL',
          '• Data/Cloud: PostgreSQL, Redis, MongoDB, Prisma, Liquibase, AWS (S3, Secrets), Docker',
        ];
        break;
      case 'projects':
        lines = [
          '1. Payments & Fintech Stack -> 4-Rail UPI Switch, Gateway & PCI Vault, Risk & Mandates (github.com/shibildas/fintech)',
          '2. RelayQueue -> High-Throughput Event Relay & Webhook Gateway (github.com/shibildas/RelayQueue)',
          '3. Distributed AMQP Bus -> RabbitMQ consumer microservices & task orchestration',
          '4. HDFC SmartGateway Engine -> Automated payment & ~1,000 monthly invoices engine',
          '5. Reviewer Evaluation Platform -> PostGraphile GraphQL & React grading platform',
        ];
        break;
      case 'papers':
        lines = [
          '1. Inside Modern Payments Infrastructure: Building All 4 Financial Rails From First Principles (Medium)',
          '2. API Composition Explained: How Microservices Fake an SQL Join (And When It Breaks) (Medium)',
          '3. The Saga Pattern Explained: How Microservices Survive Distributed Failures (Medium)',
          '4. CQRS Explained From First Principles: Sales Dashboard From 11s to 3ms (Medium)',
          '5. 6 Software Deployment Strategies Every Engineer Should Know (Medium)',
          '6. 8 Unwritten Laws of Clean REST API Design (Medium)',
          '7. Concurrency Made Easy: A System Design Guide (Medium)',
          '8. The Internet’s Secret Languages: Exploring Communication Protocols (Medium)',
          '9. Streamlining Microservices with KrakenD: The Power of API Gateways (Medium)',
        ];
        break;
      case 'contact':
        lines = [
          '• Email:    shibildas@gmail.com',
          '• Phone:    +91 9633450878',
          '• LinkedIn: linkedin.com/in/shibil-dev',
          '• GitHub:   github.com/shibildas',
          '• Medium:   medium.com/@shibildas',
        ];
        break;
      case 'clear':
        this.terminalOutput.set([]);
        return;
      default:
        lines = [`Command not recognized: "${raw}". Type "help" for available commands.`];
    }

    this.terminalOutput.update((prev) => [...prev, { command: raw, lines }]);
  }
}
