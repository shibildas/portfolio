import { Component, inject } from '@angular/core';
import { PipelineSimulatorFacade } from '../../../domains/architecture-lab/application/pipeline-simulator.facade';
import { SectionHeadingMolecule } from '../../molecules/section-heading/section-heading.molecule';
import { PipelineStageCardMolecule } from '../../molecules/pipeline-stage-card/pipeline-stage-card.molecule';

@Component({
  selector: 'app-event-pipeline-lab',
  standalone: true,
  imports: [SectionHeadingMolecule, PipelineStageCardMolecule],
  template: `
    <section id="architecture" class="section simulator-section">
      <div class="container">
        <div class="section-header">
          <app-section-heading
            badge="INTERACTIVE ARCHITECTURE LAB"
            badgeVariant="emerald"
            titlePrefix="Live Distributed"
            titleAccent="Event Pipeline Simulator"
            subtitle="Experience how my production architectures handle high-concurrency webhooks, Redis idempotency locking, RabbitMQ (AMQP) message routing, and zero-leakage PostgreSQL financial settlement."
          />

          <button
            type="button"
            class="btn-simulate"
            [class.running]="simulator.isSimulating()"
            (click)="simulator.triggerSimulation()"
          >
            <span class="sim-indicator"></span>
            <span>{{
              simulator.isSimulating() ? 'Streaming Event Packet...' : 'Trigger Live Event Pipeline'
            }}</span>
          </button>
        </div>

        <div class="simulator-board">
          <!-- 4-Stage Topology Nodes -->
          <div class="pipeline-track">
            @for (node of simulator.pipelineSteps; track node.step) {
              <app-pipeline-stage-card
                [node]="node"
                [activeStep]="simulator.activePipelineStep()"
              />
            }
          </div>

          <!-- Live Telemetry Console -->
          <div class="telemetry-console">
            <div class="console-bar">
              <div class="window-dots">
                <span></span><span></span><span></span>
              </div>
              <span class="console-title">amqp-relay-cluster://telemetry-stream (p99: 84ms)</span>
              <span class="console-status">{{
                simulator.isSimulating() ? 'PROCESSING' : 'READY'
              }}</span>
            </div>
            <div class="console-body">
              @for (log of simulator.simulationLogs(); track $index) {
                <div class="log-row" [attr.data-status]="log.status">
                  <span class="log-time">{{ log.time }}</span>
                  <span class="log-stage">[{{ log.stage }}]</span>
                  <span class="log-msg">{{ log.msg }}</span>
                </div>
              }
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class EventPipelineLabOrganism {
  readonly simulator = inject(PipelineSimulatorFacade);
}
