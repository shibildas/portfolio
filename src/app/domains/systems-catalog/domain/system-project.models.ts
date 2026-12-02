export type SystemCategory = 'ALL' | 'FINTECH' | 'DISTRIBUTED' | 'FULLSTACK';

export interface SystemRailHighlight {
  readonly num: string;
  readonly metric: string;
  readonly name: string;
  readonly desc: string;
}

export interface SystemProject {
  readonly id: string;
  readonly title: string;
  readonly subtitle: string;
  readonly category: Exclude<SystemCategory, 'ALL'>;
  readonly badge: string;
  readonly metrics: string;
  readonly description: string;
  readonly architectureHighlights: readonly string[];
  readonly rails?: readonly SystemRailHighlight[];
  readonly tech: readonly string[];
  readonly github?: string;
  readonly articleUrl?: string;
  readonly featured?: boolean;
  readonly flagshipWide?: boolean;
}
