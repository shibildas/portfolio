import { Component, input } from '@angular/core';

@Component({
  selector: 'app-tech-chip',
  standalone: true,
  template: `
    <span class="tech-tag" [class.topic-pill]="variant() === 'subtle'">
      {{ label() }}
    </span>
  `,
})
export class TechChipAtom {
  readonly label = input.required<string>();
  readonly variant = input<'default' | 'subtle'>('default');
}
