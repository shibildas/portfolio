export interface TerminalLogBlock {
  readonly command?: string;
  readonly lines: readonly string[];
  readonly isAccent?: boolean;
}
