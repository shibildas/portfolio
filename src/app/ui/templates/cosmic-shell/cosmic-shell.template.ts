import {
  AfterViewInit,
  Component,
  ElementRef,
  HostListener,
  OnDestroy,
  ViewChild,
  inject,
} from '@angular/core';
import { CursorTelemetryService } from '../../../core/telemetry/cursor-telemetry.service';
import { CommandShellFacade } from '../../../domains/command-shell/application/command-shell.facade';
import { NavbarHeaderOrganism } from '../../organisms/navbar-header/navbar-header.organism';
import { CliTerminalModalOrganism } from '../../organisms/cli-terminal-modal/cli-terminal-modal.organism';

@Component({
  selector: 'app-cosmic-shell',
  standalone: true,
  imports: [NavbarHeaderOrganism, CliTerminalModalOrganism],
  template: `
    <!-- Interactive Distributed Topology Canvas & Ambient Cursor Glow -->
    <canvas #networkCanvas class="network-canvas" aria-hidden="true"></canvas>
    <div
      class="cursor-spotlight"
      [style.left.px]="telemetry.cursorX()"
      [style.top.px]="telemetry.cursorY()"
      aria-hidden="true"
    ></div>
    <div class="ambient-orb orb-emerald" aria-hidden="true"></div>
    <div class="ambient-orb orb-indigo" aria-hidden="true"></div>

    <!-- Sticky Glass Navigation Header Organism -->
    <app-navbar-header />

    <!-- Page Content Slot -->
    <main>
      <ng-content />
    </main>

    <!-- Footer -->
    <footer class="site-footer">
      <div class="container footer-inner">
        <div class="footer-left">
          <span class="footer-brand">SHIBIL DAS T P</span>
          <span class="footer-copy">
            • “Engineering systems that scale.” • Domain-Driven &amp; Atomic Angular Architecture
          </span>
        </div>
        <div class="footer-right">
          <button type="button" class="footer-cmd" (click)="shell.toggleTerminal()">
            Press <kbd>⌘K</kbd> for Interactive Terminal
          </button>
        </div>
      </div>
    </footer>

    <!-- Interactive CLI Modal Organism -->
    <app-cli-terminal-modal />
  `,
})
export class CosmicShellTemplate implements AfterViewInit, OnDestroy {
  @ViewChild('networkCanvas') canvasRef!: ElementRef<HTMLCanvasElement>;

  readonly telemetry = inject(CursorTelemetryService);
  readonly shell = inject(CommandShellFacade);

  private animFrameId: number | null = null;

  @HostListener('window:scroll')
  onWindowScroll(): void {
    this.telemetry.updateScroll(window.scrollY);
  }

  @HostListener('window:mousemove', ['$event'])
  onMouseMove(e: MouseEvent): void {
    this.telemetry.updateCursor(e.clientX, e.clientY);
  }

  @HostListener('window:keydown', ['$event'])
  onKeyDown(e: KeyboardEvent): void {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      this.shell.toggleTerminal();
    } else if (e.key === 'Escape') {
      this.shell.closeTerminal();
    }
  }

  ngAfterViewInit(): void {
    this.initNetworkCanvas();
  }

  ngOnDestroy(): void {
    if (this.animFrameId !== null) {
      cancelAnimationFrame(this.animFrameId);
    }
  }

  private initNetworkCanvas(): void {
    const canvas = this.canvasRef?.nativeElement;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    const count = Math.min(55, Math.floor((width * height) / 24000));
    const nodes = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.45,
      vy: (Math.random() - 0.5) * 0.45,
      r: Math.random() * 1.8 + 1,
      pulse: Math.random() * Math.PI * 2,
    }));

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      const mx = this.telemetry.cursorX();
      const my = this.telemetry.cursorY();

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        n.x += n.vx;
        n.y += n.vy;
        n.pulse += 0.02;

        if (n.x < 0 || n.x > width) n.vx *= -1;
        if (n.y < 0 || n.y > height) n.vy *= -1;

        const alpha = 0.35 + Math.sin(n.pulse) * 0.2;
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(0, 245, 160, ${alpha})`;
        ctx.fill();

        for (let j = i + 1; j < nodes.length; j++) {
          const m = nodes[j];
          const dx = n.x - m.x;
          const dy = n.y - m.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 150) {
            const lineAlpha = (1 - dist / 150) * 0.12;
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(m.x, m.y);
            ctx.strokeStyle = `rgba(0, 217, 245, ${lineAlpha})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }

        if (mx > 0 && my > 0) {
          const cdx = n.x - mx;
          const cdy = n.y - my;
          const cdist = Math.sqrt(cdx * cdx + cdy * cdy);
          if (cdist < 190) {
            const cAlpha = (1 - cdist / 190) * 0.25;
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(mx, my);
            ctx.strokeStyle = `rgba(0, 245, 160, ${cAlpha})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }

      this.animFrameId = requestAnimationFrame(render);
    };

    render();
  }
}
