import { Component, input } from '@angular/core';
import { ExecutiveProfile } from '../../../domains/identity/domain/identity.models';

@Component({
  selector: 'app-holographic-portrait',
  standalone: true,
  template: `
    <div class="portrait-stage">
      <div class="orbital-ring ring-outer" aria-hidden="true"></div>
      <div class="orbital-ring ring-inner" aria-hidden="true"></div>

      <!-- Floating Telemetry Badges -->
      <div class="floating-chip chip-top-left">
        <span class="chip-icon emerald">⚡</span>
        <div>
          <div class="chip-title">21-Member Team</div>
          <div class="chip-sub">Engineering Leadership</div>
        </div>
      </div>

      <div class="floating-chip chip-top-right">
        <span class="chip-icon cyan">🛡️</span>
        <div>
          <div class="chip-title">₹1–3 Cr / Month</div>
          <div class="chip-sub">Zero Payment Leakage</div>
        </div>
      </div>

      <div class="floating-chip chip-bottom-left">
        <span class="chip-icon indigo">🔄</span>
        <div>
          <div class="chip-title">RabbitMQ &amp; KrakenD</div>
          <div class="chip-sub">Event-Driven Core</div>
        </div>
      </div>

      <!-- Main Portrait Card -->
      <div class="portrait-card">
        <div class="portrait-glow-border"></div>
        <div class="portrait-image-wrap">
          <img
            [src]="profile().portraitAssetPath"
            [alt]="profile().fullName + ' — ' + profile().roleTitle"
            class="portrait-img"
          />
          <div class="portrait-vignette"></div>
        </div>

        <div class="portrait-caption">
          <div class="caption-header">
            <div>
              <h2 class="caption-name">{{ profile().fullName }}</h2>
              <p class="caption-role">{{ profile().roleTitle }} &#64; Packapeer</p>
            </div>
            <span class="live-badge">
              <span class="live-dot"></span>
              ACTIVE
            </span>
          </div>
          <div class="caption-quote">“Engineering systems that scale.”</div>
        </div>
      </div>
    </div>
  `,
})
export class HolographicPortraitMolecule {
  readonly profile = input.required<ExecutiveProfile>();
}
