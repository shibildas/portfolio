import { Component, inject } from '@angular/core';
import { CareerGovernanceFacade } from '../../../domains/career-governance/application/career-governance.facade';
import { SoundEngineService } from '../../../core/audio/sound-engine.service';
import { SectionHeadingMolecule } from '../../molecules/section-heading/section-heading.molecule';
import { ProgressMeterAtom } from '../../atoms/progress-meter/progress-meter.atom';

@Component({
  selector: 'app-repertoire-matrix',
  standalone: true,
  imports: [SectionHeadingMolecule, ProgressMeterAtom],
  template: `
    <section id="skills" class="section skills-section">
      <div class="container">
        <div class="section-header">
          <app-section-heading
            badge="SYSTEM CAPABILITIES"
            badgeVariant="cyan"
            titlePrefix="Full-Spectrum"
            titleAccent="Technical Repertoire"
            subtitle="Deep expertise across distributed backend engineering, message brokers, modern reactive frontends, and cloud governance."
          />
        </div>

        <div class="skills-grid">
          @for (group of career.skillGroups(); track group.category) {
            <div
              class="skill-group-card"
              [class.fintech-spotlight]="group.spotlight"
              (mouseenter)="sound.play('hover')"
            >
              <div class="skill-group-header">
                <div>
                  <h3 class="group-title">{{ group.category }}</h3>
                  <p class="group-subtitle">{{ group.subtitle }}</p>
                </div>
                <span class="group-badge">{{ group.badgeLabel ?? (group.skills.length + ' Core Areas') }}</span>
              </div>

              <div class="skill-bars">
                @for (skill of group.skills; track skill.name) {
                  <app-progress-meter
                    [name]="skill.name"
                    [level]="skill.level"
                    [tag]="skill.tag"
                  />
                }
              </div>
            </div>
          }
        </div>
      </div>
    </section>
  `,
})
export class RepertoireMatrixOrganism {
  readonly career = inject(CareerGovernanceFacade);
  readonly sound = inject(SoundEngineService);
}
