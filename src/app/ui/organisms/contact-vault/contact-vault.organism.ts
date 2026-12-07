import { Component, inject } from '@angular/core';
import { IdentityFacade } from '../../../domains/identity/application/identity.facade';
import { SoundEngineService } from '../../../core/audio/sound-engine.service';
import { SectionBadgeAtom } from '../../atoms/section-badge/section-badge.atom';

@Component({
  selector: 'app-contact-vault',
  standalone: true,
  imports: [SectionBadgeAtom],
  template: `
    <section id="contact" class="section contact-section">
      <div class="container">
        <!-- Education Row -->
        <div class="education-strip">
          @for (edu of identity.education(); track edu.institution) {
            <div class="edu-card" (mouseenter)="sound.play('hover')">
              <div class="edu-top">
                @if (edu.period) {<span class="edu-period">{{ edu.period }}</span>}
                <span class="edu-loc">{{ edu.location }}</span>
              </div>
              <h3 class="edu-degree">{{ edu.degree }}</h3>
              <div class="edu-inst">{{ edu.institution }}</div>
              <p class="edu-detail">{{ edu.detail }}</p>
            </div>
          }
        </div>

        <!-- Executive Contact Panel -->
        <div class="contact-cta-card">
          <div class="contact-glow" aria-hidden="true"></div>
          <div class="contact-content">
            <app-section-badge label="INITIATE CONNECTION" variant="emerald" />
            <h2 class="contact-heading">
              Hiring for <span class="gradient-text">payments or fintech backend?</span>
            </h2>
            <p class="contact-sub">
              Open to senior backend roles in payments and fintech. I can join immediately and I'm
              ready to relocate: Bengaluru, Hyderabad, Mumbai, Gurugram or remote.
            </p>

            <div class="contact-direct-grid">
              <a
                [href]="'mailto:' + identity.profile().email"
                class="contact-pill"
                (mouseenter)="sound.play('hover')"
              >
                <span class="pill-label">EMAIL DIRECT</span>
                <span class="pill-value">{{ identity.profile().email }}</span>
              </a>

              <a
                href="tel:+919633450878"
                class="contact-pill"
                (mouseenter)="sound.play('hover')"
              >
                <span class="pill-label">PHONE / WHATSAPP</span>
                <span class="pill-value">{{ identity.profile().phone }}</span>
              </a>

              <a
                href="https://www.linkedin.com/in/shibil-dev/"
                target="_blank"
                rel="noopener noreferrer"
                class="contact-pill"
                (mouseenter)="sound.play('hover')"
              >
                <span class="pill-label">LINKEDIN</span>
                <span class="pill-value">linkedin.com/in/shibil-dev</span>
              </a>

              <a
                href="https://github.com/shibildas"
                target="_blank"
                rel="noopener noreferrer"
                class="contact-pill"
                (mouseenter)="sound.play('hover')"
              >
                <span class="pill-label">GITHUB</span>
                <span class="pill-value">github.com/shibildas</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class ContactVaultOrganism {
  readonly identity = inject(IdentityFacade);
  readonly sound = inject(SoundEngineService);
}
