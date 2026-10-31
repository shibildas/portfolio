import { Component, inject, signal } from '@angular/core';
import { SoundEngineService } from '../../../core/audio/sound-engine.service';
import { CursorTelemetryService } from '../../../core/telemetry/cursor-telemetry.service';
import { CommandShellFacade } from '../../../domains/command-shell/application/command-shell.facade';
import { IdentityFacade } from '../../../domains/identity/application/identity.facade';

@Component({
  selector: 'app-navbar-header',
  standalone: true,
  template: `
    <header class="site-header" [class.is-scrolled]="telemetry.scrolled()">
      <div class="container nav-inner">
        <a href="#about" class="brand" (mouseenter)="sound.play('hover')">
          <span class="brand-mark has-icon">
            <img src="app-icon.png" alt="Shibil Das App Icon" class="brand-icon-img" />
            <span class="brand-dot"></span>
          </span>
          <div class="brand-text">
            <span class="brand-name">{{ identity.profile().shortName }}</span>
            <span class="brand-role">LEAD SOFTWARE ENGINEER</span>
          </div>
        </a>

        <nav class="nav-links" [class.mobile-open]="mobileMenuOpen()">
          <a href="#about" (click)="mobileMenuOpen.set(false)" (mouseenter)="sound.play('hover')">Overview</a>
          <a href="#architecture" (click)="mobileMenuOpen.set(false)" (mouseenter)="sound.play('hover')">Live Simulator</a>
          <a href="#projects" (click)="mobileMenuOpen.set(false)" (mouseenter)="sound.play('hover')">Systems</a>
          <a href="#publications" (click)="mobileMenuOpen.set(false)" (mouseenter)="sound.play('hover')">Papers</a>
          <a href="#experience" (click)="mobileMenuOpen.set(false)" (mouseenter)="sound.play('hover')">Leadership</a>
          <a href="#skills" (click)="mobileMenuOpen.set(false)" (mouseenter)="sound.play('hover')">Repertoire</a>
          <a href="#contact" (click)="mobileMenuOpen.set(false)" (mouseenter)="sound.play('hover')">Contact</a>

          <a
            href="tel:+919633450878"
            class="mobile-call-cta"
            (click)="mobileMenuOpen.set(false); sound.play('click')"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
            </svg>
            <span>Call {{ identity.profile().phone }}</span>
          </a>
        </nav>

        <div class="nav-actions">
          <button
            type="button"
            class="action-pill sound-btn"
            [class.active]="sound.soundEnabled()"
            (click)="sound.toggleSound()"
            title="Toggle Interactive UI Audio"
          >
            <span class="sound-wave" [class.playing]="sound.soundEnabled()">
              <i></i><i></i><i></i>
            </span>
            <span class="action-label">{{ sound.soundEnabled() ? 'Audio ON' : 'Audio' }}</span>
          </button>

          <button
            type="button"
            class="action-pill cli-btn"
            (click)="shell.toggleTerminal()"
            title="Open System Terminal (Ctrl + K)"
          >
            <span class="cli-prompt">&gt;_</span>
            <span class="cli-label">CLI</span>
            <kbd class="kbd-hint">⌘K</kbd>
          </button>

          <a
            href="tel:+919633450878"
            class="btn-cta-nav call-btn"
            title="Call Shibil Das (+91 9633450878)"
            (click)="sound.play('click')"
            (mouseenter)="sound.play('hover')"
          >
            <span class="call-icon-pulse">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
            </span>
            <span class="call-text">Call Now</span>
          </a>

          <button
            type="button"
            class="mobile-toggle"
            (click)="mobileMenuOpen.set(!mobileMenuOpen())"
            aria-label="Toggle navigation"
          >
            <span [class.open]="mobileMenuOpen()"></span>
          </button>
        </div>
      </div>
    </header>
  `,
})
export class NavbarHeaderOrganism {
  readonly sound = inject(SoundEngineService);
  readonly telemetry = inject(CursorTelemetryService);
  readonly shell = inject(CommandShellFacade);
  readonly identity = inject(IdentityFacade);
  readonly mobileMenuOpen = signal(false);
}
