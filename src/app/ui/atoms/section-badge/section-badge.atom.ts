import { Component, input } from '@angular/core';

@Component({
  selector: 'app-section-badge',
  standalone: true,
  template: `
    <span
      class="badge"
      [class.badge-cyan]="variant() === 'cyan'"
      [class.badge-indigo]="variant() === 'indigo'"
    >
      {{ label() }}
    </span>
  `,
})
export class SectionBadgeAtom {
  readonly label = input.required<string>();
  readonly variant = input<'emerald' | 'cyan' | 'indigo'>('emerald');
}
