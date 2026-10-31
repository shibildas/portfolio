import { Component, inject } from '@angular/core';
import { CareerGovernanceFacade } from '../../../domains/career-governance/application/career-governance.facade';
import { SoundEngineService } from '../../../core/audio/sound-engine.service';
import { SectionHeadingMolecule } from '../../molecules/section-heading/section-heading.molecule';
import { TechChipAtom } from '../../atoms/tech-chip/tech-chip.atom';

@Component({
  selector: 'app-career-timeline',
  standalone: true,
  imports: [SectionHeadingMolecule, TechChipAtom],
  template: `
    <section id="experience" class="section experience-section">
      <div class="container">
        <div class="section-header">
          <app-section-heading
            badge="CAREER TRAJECTORY"
            badgeVariant="emerald"
            titlePrefix="Engineering Leadership &"
            titleAccent="Impact Timeline"
            subtitle="Rapid progression from Junior Engineer to Senior Engineer to Lead Software Engineer directing a 21-member organization."
          />
        </div>

        <div class="timeline">
          @for (exp of career.experiences(); track exp.title + exp.period; let idx = $index) {
            <div
              class="timeline-item"
              [class.current]="idx === 0"
              (mouseenter)="sound.play('hover')"
            >
              <div class="timeline-marker">
                <span class="marker-core"></span>
              </div>

              <div class="timeline-card">
                <div class="timeline-header">
                  <div>
                    <span class="role-badge">{{ exp.badge }}</span>
                    <h3 class="role-title">{{ exp.title }}</h3>
                    <div class="role-company">
                      <strong>{{ exp.company }}</strong>
                      <span>•</span>
                      <span>{{ exp.location }}</span>
                    </div>
                  </div>
                  <div class="role-period">{{ exp.period }}</div>
                </div>

                <ul class="role-highlights">
                  @for (point of exp.highlights; track point) {
                    <li>{{ point }}</li>
                  }
                </ul>

                <div class="role-stack">
                  @for (tech of exp.stack; track tech) {
                    <app-tech-chip [label]="tech" />
                  }
                </div>
              </div>
            </div>
          }
        </div>
      </div>
    </section>
  `,
})
export class CareerTimelineOrganism {
  readonly career = inject(CareerGovernanceFacade);
  readonly sound = inject(SoundEngineService);
}
