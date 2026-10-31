import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommandShellFacade } from '../../../domains/command-shell/application/command-shell.facade';

@Component({
  selector: 'app-cli-terminal-modal',
  standalone: true,
  imports: [FormsModule],
  template: `
    @if (shell.terminalOpen()) {
      <div class="terminal-backdrop" (click)="shell.toggleTerminal()">
        <div class="terminal-modal" (click)="$event.stopPropagation()">
          <div class="terminal-header">
            <div class="window-dots">
              <span class="close-dot" (click)="shell.toggleTerminal()"></span>
              <span></span>
              <span></span>
            </div>
            <div class="terminal-title">
              shibil-das&#64;ddd-atomic-shell:~ (Interactive Architecture CLI)
            </div>
            <button type="button" class="terminal-close" (click)="shell.toggleTerminal()">
              ESC
            </button>
          </div>

          <div class="terminal-quick-bar">
            <span class="quick-label">Quick Commands:</span>
            @for (cmd of shell.quickCommands; track cmd) {
              <button type="button" class="quick-chip" (click)="shell.executeCommand(cmd)">
                {{ cmd }}
              </button>
            }
          </div>

          <div class="terminal-body">
            @for (entry of shell.terminalOutput(); track $index) {
              <div class="term-block" [class.accent]="entry.isAccent">
                @if (entry.command) {
                  <div class="term-cmd-line">
                    <span class="prompt">shibil&#64;lead-eng:~$</span>
                    <span>{{ entry.command }}</span>
                  </div>
                }
                @for (line of entry.lines; track line) {
                  <div class="term-line">{{ line }}</div>
                }
              </div>
            }
          </div>

          <div class="terminal-input-row">
            <span class="prompt">shibil&#64;lead-eng:~$</span>
            <input
              type="text"
              class="terminal-input"
              [(ngModel)]="commandInput"
              (keyup.enter)="submitCommand()"
              placeholder="Type a command (e.g., whoami, impact, architecture, stack, projects, papers, contact)..."
              autofocus
            />
            <button type="button" class="term-exec-btn" (click)="submitCommand()">RUN</button>
          </div>
        </div>
      </div>
    }
  `,
})
export class CliTerminalModalOrganism {
  readonly shell = inject(CommandShellFacade);
  commandInput = '';

  submitCommand(): void {
    if (!this.commandInput.trim()) return;
    this.shell.executeCommand(this.commandInput);
    this.commandInput = '';
  }
}
