export interface TechnicalPaper {
  readonly title: string;
  readonly category: string;
  readonly readTime: string;
  readonly date: string;
  readonly summary: string;
  readonly topics: readonly string[];
  readonly url: string;
  readonly accent: 'emerald' | 'cyan' | 'indigo';
  readonly featured?: boolean;
}
