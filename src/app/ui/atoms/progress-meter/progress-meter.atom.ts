import { Component, input } from '@angular/core';

@Component({
  selector: 'app-progress-meter',
  standalone: true,
  template: `
    <div class="skill-item">
      <div class="skill-info">
        <span class="skill-name">{{ name() }}</span>
        <div class="skill-meta">
          @if (tag()) {
            <span class="skill-tag">{{ tag() }}</span>
          }
          <span class="skill-pct">{{ level() }}%</span>
        </div>
      </div>
      <div class="skill-track">
        <div class="skill-fill" [style.width.%]="level()"></div>
      </div>
    </div>
  `,
})
export class ProgressMeterAtom {
  readonly name = input.required<string>();
  readonly level = input.required<number>();
  readonly tag = input<string | undefined>(undefined);
}
