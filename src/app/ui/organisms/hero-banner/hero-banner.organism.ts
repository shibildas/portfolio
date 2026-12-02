import { Component, inject } from '@angular/core';
import { IdentityFacade } from '../../../domains/identity/application/identity.facade';
import { CommandShellFacade } from '../../../domains/command-shell/application/command-shell.facade';
import { SoundEngineService } from '../../../core/audio/sound-engine.service';
import { HolographicPortraitMolecule } from '../../molecules/holographic-portrait/holographic-portrait.molecule';
import { MetricKpiCardMolecule } from '../../molecules/metric-kpi-card/metric-kpi-card.molecule';

@Component({
  selector: 'app-hero-banner',
  standalone: true,
  imports: [HolographicPortraitMolecule, MetricKpiCardMolecule],
  template: `
    <section id="about" class="hero-section">
      <div class="container">
        <div class="hero-grid">
          <!-- Left Column: Narrative & Executive Positioning -->
          <div class="hero-content">
            <div class="status-banner">
              <span class="pulse-dot"></span>
              <span class="status-text">{{ identity.profile().roleTitle }} • {{ identity.profile().location }}</span>
              <span class="status-divider">|</span>
              <span class="status-highlight">{{ identity.profile().availabilityStatus }}</span>
            </div>

            <h1 class="hero-title">
              {{ identity.profile().heroHeadlinePrefix }}
              <span class="gradient-text">{{ identity.profile().heroHeadlineAccent }}</span>
            </h1>

            <p class="hero-subtitle">
              I’m <strong>{{ identity.profile().fullName }}</strong> — a Lead Software Engineer directing a
              <strong>21-member cross-functional engineering team</strong> and specializing in
              <strong>Payments &amp; FinTech Infrastructure</strong>, fault-tolerant distributed backends,
              <strong>RabbitMQ (AMQP)</strong> event buses, and <strong>KrakenD</strong> API gateways—processing
              <strong>₹1–3 Cr/month</strong> in production with zero payment leakage and engineering all
              <strong>4 core financial rails</strong> from first principles.
            </p>

            <div class="hero-quote-box">
              <span class="quote-bar"></span>
              <p>“{{ identity.profile().signatureQuote }}”</p>
            </div>

            <div class="hero-cta-row">
              <a
                href="#projects"
                class="btn-primary"
                (click)="sound.play('click')"
                (mouseenter)="sound.play('hover')"
              >
                <span>Explore Production Systems</span>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </a>

              <button
                type="button"
                class="btn-secondary"
                (click)="shell.toggleTerminal()"
                (mouseenter)="sound.play('hover')"
              >
                <span class="mono-accent">&gt;_</span>
                <span>Launch Interactive CLI</span>
              </button>
            </div>

            <!-- Social & Architectural Links -->
            <div class="social-strip">
              @for (social of identity.socials(); track social.id) {
                <a
                  [href]="social.url"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="social-chip"
                  [class.social-chip-fintech]="social.id === 'fintech-stack'"
                  (mouseenter)="sound.play('hover')"
                >
                  <span>{{ social.label }}</span>
                </a>
              }
            </div>
          </div>

          <!-- Right Column: Holographic Executive Portrait Showcase -->
          <div class="hero-visual">
            <app-holographic-portrait [profile]="identity.profile()" />
          </div>
        </div>

        <!-- High-Impact Telemetry KPI Strip -->
        <div class="metrics-grid">
          @for (item of identity.metrics(); track item.label) {
            <app-metric-kpi-card [metric]="item" />
          }
        </div>
      </div>
    </section>
  `,
})
export class HeroBannerOrganism {
  readonly identity = inject(IdentityFacade);
  readonly shell = inject(CommandShellFacade);
  readonly sound = inject(SoundEngineService);
}
