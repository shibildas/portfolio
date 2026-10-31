import { Component, input } from '@angular/core';
import { SectionBadgeAtom } from '../../atoms/section-badge/section-badge.atom';

@Component({
  selector: 'app-section-heading',
  standalone: true,
  imports: [SectionBadgeAtom],
  template: `
    <div>
      <app-section-badge [label]="badge()" [variant]="badgeVariant()" />
      <h2 class="section-title">
        {{ titlePrefix() }} <span class="gradient-text">{{ titleAccent() }}</span>
      </h2>
      <p class="section-desc">{{ subtitle() }}</p>
    </div>
  `,
})
export class SectionHeadingMolecule {
  readonly badge = input.required<string>();
  readonly badgeVariant = input<'emerald' | 'cyan' | 'indigo'>('emerald');
  readonly titlePrefix = input.required<string>();
  readonly titleAccent = input.required<string>();
  readonly subtitle = input.required<string>();
}
