import { Injectable, inject, signal } from '@angular/core';
import { PipelineStageNode, TelemetryLogEntry } from '../domain/pipeline.models';
import { SoundEngineService } from '../../../core/audio/sound-engine.service';

@Injectable({ providedIn: 'root' })
export class PipelineSimulatorFacade {
  private readonly sound = inject(SoundEngineService);

  readonly isSimulating = signal(false);
  readonly activePipelineStep = signal<number>(0);

  readonly pipelineSteps: readonly PipelineStageNode[] = [
    {
      step: 1,
      name: 'Edge Gateway & HMAC',
      tech: 'KrakenD / Crypto SHA-256',
      desc: 'Timing-safe signature verification & ±300s replay protection window',
    },
    {
      step: 2,
      name: 'Idempotency Lock',
      tech: 'Upstash Redis Cluster',
      desc: 'Atomic SHA-256 payload fingerprinting & distributed TTL locking',
    },
    {
      step: 3,
      name: 'AMQP Event Bus',
      tech: 'RabbitMQ Topic Exchange',
      desc: 'Durable message routing with Awilix IoC consumer microservices',
    },
    {
      step: 4,
      name: 'Settlement & DLQ Guard',
      tech: 'PostgreSQL / Full Jitter',
      desc: 'Zero-leakage transaction commit or exponential backoff with Full Jitter',
    },
  ];

  readonly simulationLogs = signal<TelemetryLogEntry[]>([
    {
      time: '00:00.00',
      stage: 'SYSTEM',
      msg: 'RelayQueue & AMQP Distributed Cluster initialized. Ready for event ingestion.',
      status: 'info',
    },
  ]);

  triggerSimulation(): void {
    if (this.isSimulating()) return;
    this.sound.play('click');
    this.isSimulating.set(true);
    this.activePipelineStep.set(1);

    const txId = 'tx_' + Math.random().toString(36).substring(2, 8).toUpperCase();
    const appendLog = (stage: string, msg: string, status: 'ok' | 'info' | 'warn' = 'ok') => {
      const now = new Date();
      const time =
        now.toTimeString().split(' ')[0] +
        '.' +
        String(now.getMilliseconds()).padStart(3, '0').slice(0, 2);
      this.simulationLogs.update((logs) => [{ time, stage, msg, status }, ...logs.slice(0, 7)]);
    };

    appendLog(
      'INGEST',
      `[${txId}] Incoming webhook POST /api/v1/relay • Verifying HMAC-SHA256 signature...`,
      'info'
    );

    setTimeout(() => {
      this.activePipelineStep.set(2);
      this.sound.play('hover');
      appendLog(
        'REDIS',
        `[${txId}] Signature valid (timingSafeEqual). Acquiring Redis idempotency lock (TTL 24h)...`,
        'ok'
      );
    }, 700);

    setTimeout(() => {
      this.activePipelineStep.set(3);
      this.sound.play('hover');
      appendLog(
        'RABBITMQ',
        `[${txId}] Published to AMQP exchange 'payments.topic' -> consumer worker pool...`,
        'info'
      );
    }, 1450);

    setTimeout(() => {
      this.activePipelineStep.set(4);
      this.sound.play('success');
      appendLog(
        'COMMIT',
        `[${txId}] Settled in PostgreSQL (84ms). Auto-invoice #INV-${Math.floor(1000 + Math.random() * 9000)} dispatched!`,
        'ok'
      );
    }, 2200);

    setTimeout(() => {
      this.isSimulating.set(false);
      this.activePipelineStep.set(0);
    }, 3100);
  }
}
