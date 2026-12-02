export interface ExperienceRole {
  readonly title: string;
  readonly period: string;
  readonly company: string;
  readonly location: string;
  readonly badge: string;
  readonly highlights: readonly string[];
  readonly stack: readonly string[];
}

export interface TechnicalCapability {
  readonly name: string;
  readonly level: number;
  readonly tag?: string;
}

export interface SkillGroup {
  readonly category: string;
  readonly icon: string;
  readonly subtitle: string;
  readonly badgeLabel?: string;
  readonly spotlight?: boolean;
  readonly skills: readonly TechnicalCapability[];
}
