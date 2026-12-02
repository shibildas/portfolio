import { Component, inject } from '@angular/core';
import { PublicationsFacade } from '../../../domains/publications/application/publications.facade';
import { SoundEngineService } from '../../../core/audio/sound-engine.service';
import { SectionHeadingMolecule } from '../../molecules/section-heading/section-heading.molecule';
import { TechChipAtom } from '../../atoms/tech-chip/tech-chip.atom';

@Component({
  selector: 'app-publications-showcase',
  standalone: true,
  imports: [SectionHeadingMolecule, TechChipAtom],
  template: `
    <section id="publications" class="section publications-section">
      <div class="container">
        <div class="section-header">
          <app-section-heading
            badge="THOUGHT LEADERSHIP & SYSTEM DESIGN"
            badgeVariant="indigo"
            titlePrefix="Published"
            titleAccent="Engineering Papers"
            subtitle="Deep-dive technical guides on payments infrastructure, microservices patterns (Saga, CQRS, API Composition), deployment strategies, concurrency, and API gateways."
          />

          <a
            href="https://medium.com/@shibildas"
            target="_blank"
            rel="noopener noreferrer"
            class="btn-outline"
            (mouseenter)="sound.play('hover')"
          >
            <span>View All on Medium</span>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M7 17L17 7M7 7h10v10" />
            </svg>
          </a>
        </div>

        <div class="articles-grid">
          @for (paper of publications.papers(); track paper.title) {
            <a
              [href]="paper.url"
              target="_blank"
              rel="noopener noreferrer"
              class="article-card"
              [class.featured-paper]="paper.featured"
              [attr.data-accent]="paper.accent"
              (mouseenter)="sound.play('hover')"
            >
              <div class="article-meta">
                <span class="article-cat">{{ paper.category }}</span>
                <span class="article-time">{{ paper.readTime }}</span>
              </div>

              <h3 class="article-title">{{ paper.title }}</h3>
              <p class="article-summary">{{ paper.summary }}</p>

              <div class="article-topics">
                @for (topic of paper.topics; track topic) {
                  <app-tech-chip [label]="topic" variant="subtle" />
                }
              </div>

              <div class="article-cta">
                <span>Read Technical Guide on Medium</span>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </div>
            </a>
          }
        </div>
      </div>
    </section>
  `,
})
export class PublicationsShowcaseOrganism {
  readonly publications = inject(PublicationsFacade);
  readonly sound = inject(SoundEngineService);
}
