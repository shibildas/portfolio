import { Component, inject, input } from '@angular/core';
import { ImpactMetric } from '../../../domains/identity/domain/identity.models';
import { SoundEngineService } from '../../../core/audio/sound-engine.service';

@Component({
  selector: 'app-metric-kpi-card',
  standalone: true,
  template: `
    <div
      class="metric-card"
      [attr.data-accent]="metric().accent"
      (mouseenter)="sound.play('hover')"
    >
      <div class="metric-top">
        <span class="metric-value">{{ metric().value }}</span>
        <span class="metric-suffix">{{ metric().suffix }}</span>
      </div>
      <div class="metric-label">{{ metric().label }}</div>
      <p class="metric-detail">{{ metric().detail }}</p>
    </div>
  `,
})
export class MetricKpiCardMolecule {
  readonly sound = inject(SoundEngineService);
  readonly metric = input.required<ImpactMetric>();
}
