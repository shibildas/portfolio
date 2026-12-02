import { Component, inject } from '@angular/core';
import { SystemsCatalogFacade } from '../../../domains/systems-catalog/application/systems-catalog.facade';
import { SoundEngineService } from '../../../core/audio/sound-engine.service';
import { SectionHeadingMolecule } from '../../molecules/section-heading/section-heading.molecule';
import { TechChipAtom } from '../../atoms/tech-chip/tech-chip.atom';

@Component({
  selector: 'app-systems-showcase',
  standalone: true,
  imports: [SectionHeadingMolecule, TechChipAtom],
  template: `
    <section id="projects" class="section projects-section">
      <div class="container">
        <div class="section-header">
          <app-section-heading
            badge="PRODUCTION CASE STUDIES"
            badgeVariant="cyan"
            titlePrefix="Architected for"
            titleAccent="High Throughput & Reliability"
            subtitle="Battle-tested distributed systems, asynchronous webhook gateways, and automated financial engines."
          />

          <div class="filter-pills">
            @for (cat of catalog.categories; track cat) {
              <button
                type="button"
                class="filter-pill"
                [class.active]="catalog.activeCategory() === cat"
                (click)="catalog.selectCategory(cat)"
              >
                {{ cat }}
              </button>
            }
          </div>
        </div>

        <div class="projects-grid">
          @for (project of catalog.filteredSystems(); track project.id) {
            <article
              class="project-card"
              [class.featured]="project.featured"
              [class.flagship-wide]="project.flagshipWide"
              (mouseenter)="sound.play('hover')"
            >
              <div class="project-top-bar">
                <span class="project-badge">{{ project.badge }}</span>
                <span class="project-metrics">{{ project.metrics }}</span>
              </div>

              <h3 class="project-title">{{ project.title }}</h3>
              <p class="project-subtitle">{{ project.subtitle }}</p>
              <p class="project-description">{{ project.description }}</p>

              @if (project.rails?.length) {
                <div class="fintech-rails-grid">
                  @for (rail of project.rails; track rail.num) {
                    <div class="rail-tile">
                      <div class="rail-head">
                        <span class="rail-num">{{ rail.num }}</span>
                        <span class="rail-metric">{{ rail.metric }}</span>
                      </div>
                      <div class="rail-name">{{ rail.name }}</div>
                      <div class="rail-desc">{{ rail.desc }}</div>
                    </div>
                  }
                </div>
              } @else {
                <div class="arch-box">
                  <div class="arch-heading">Architectural Highlights</div>
                  <ul class="arch-list">
                    @for (pt of project.architectureHighlights; track pt) {
                      <li>{{ pt }}</li>
                    }
                  </ul>
                </div>
              }

              <div class="project-footer">
                <div class="tech-tags">
                  @for (t of project.tech; track t) {
                    <app-tech-chip [label]="t" />
                  }
                </div>

                @if (project.github || project.articleUrl) {
                  <div style="display: flex; align-items: center; gap: 1rem; flex-wrap: wrap;">
                    @if (project.github) {
                      <a
                        [href]="project.github"
                        target="_blank"
                        rel="noopener noreferrer"
                        class="project-link"
                        (click)="sound.play('click')"
                      >
                        <span>{{ project.flagshipWide ? 'Explore Fintech Repo' : 'View Source on GitHub' }}</span>
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
                          <path d="M7 17L17 7M7 7h10v10" />
                        </svg>
                      </a>
                    }
                    @if (project.articleUrl) {
                      <a
                        [href]="project.articleUrl"
                        target="_blank"
                        rel="noopener noreferrer"
                        class="project-link"
                        (click)="sound.play('click')"
                      >
                        <span>Read Architecture Essay</span>
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
                          <path d="M7 17L17 7M7 7h10v10" />
                        </svg>
                      </a>
                    }
                  </div>
                }
              </div>
            </article>
          }
        </div>
      </div>
    </section>
  `,
})
export class SystemsShowcaseOrganism {
  readonly catalog = inject(SystemsCatalogFacade);
  readonly sound = inject(SoundEngineService);
}
