export interface ImpactMetric {
  readonly value: string;
  readonly suffix: string;
  readonly label: string;
  readonly detail: string;
  readonly accent: 'emerald' | 'cyan' | 'indigo';
}

export interface EducationRecord {
  readonly institution: string;
  readonly period: string;
  readonly location: string;
  readonly degree: string;
  readonly detail: string;
}

export interface SocialChannel {
  readonly id: string;
  readonly label: string;
  readonly url: string;
  readonly handle: string;
}

export interface ExecutiveProfile {
  readonly fullName: string;
  readonly shortName: string;
  readonly roleTitle: string;
  readonly location: string;
  readonly availabilityStatus: string;
  readonly heroHeadlinePrefix: string;
  readonly heroHeadlineAccent: string;
  readonly signatureQuote: string;
  readonly executiveSummary: string;
  readonly portraitAssetPath: string;
  readonly email: string;
  readonly phone: string;
}
