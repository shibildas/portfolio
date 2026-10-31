import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class CursorTelemetryService {
  readonly cursorX = signal(0);
  readonly cursorY = signal(0);
  readonly scrolled = signal(false);

  updateCursor(x: number, y: number): void {
    this.cursorX.set(x);
    this.cursorY.set(y);
  }

  updateScroll(scrollY: number): void {
    this.scrolled.set(scrollY > 40);
  }
}
