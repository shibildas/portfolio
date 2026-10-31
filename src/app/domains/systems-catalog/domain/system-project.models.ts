export type SystemCategory = 'ALL' | 'DISTRIBUTED' | 'FINTECH' | 'FULLSTACK';

export interface SystemProject {
  readonly id: string;
  readonly title: string;
  readonly subtitle: string;
  readonly category: Exclude<SystemCategory, 'ALL'>;
  readonly badge: string;
  readonly metrics: string;
  readonly description: string;
  readonly architectureHighlights: readonly string[];
  readonly tech: readonly string[];
  readonly github?: string;
  readonly featured?: boolean;
}
