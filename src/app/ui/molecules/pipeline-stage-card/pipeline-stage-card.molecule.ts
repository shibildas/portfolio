import { Component, input } from '@angular/core';
import { PipelineStageNode } from '../../../domains/architecture-lab/domain/pipeline.models';

@Component({
  selector: 'app-pipeline-stage-card',
  standalone: true,
  template: `
    <div
      class="pipeline-node"
      [class.is-active]="activeStep() === node().step"
      [class.is-complete]="activeStep() > node().step"
    >
      <div class="node-header">
        <span class="node-step">0{{ node().step }}</span>
        <span class="node-tech">{{ node().tech }}</span>
      </div>
      <h3 class="node-title">{{ node().name }}</h3>
      <p class="node-desc">{{ node().desc }}</p>
      <div class="node-pulse-bar"></div>
    </div>
  `,
})
export class PipelineStageCardMolecule {
  readonly node = input.required<PipelineStageNode>();
  readonly activeStep = input.required<number>();
}
