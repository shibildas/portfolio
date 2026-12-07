import { Injectable } from '@angular/core';
import {
  EducationRecord,
  ExecutiveProfile,
  ImpactMetric,
  SocialChannel,
} from '../domain/identity.models';

@Injectable({ providedIn: 'root' })
export class IdentityRepository {
  getExecutiveProfile(): ExecutiveProfile {
    return {
      fullName: 'Shibil Das T P',
      shortName: 'SHIBIL DAS',
      roleTitle: 'Senior Backend Engineer, Payments',
      location: 'Bengaluru, Karnataka',
      availabilityStatus: 'Open to senior backend roles in fintech · Immediate joiner',
      heroHeadlinePrefix: 'Payment systems',
      heroHeadlineAccent: 'where every rupee balances.',
      signatureQuote:
        'Promoted from Junior to Lead in two years. I own money paths end to end: idempotent APIs, exactly-once debits, double-entry ledgers and reconciliation.',
      executiveSummary:
        'Backend engineer in Node.js, TypeScript and PostgreSQL. I architected and ran a payment collection and billing engine on HDFC Bank SmartGateway that processes ₹1–3 crore a month, led a team of 21, and built an open-source stack covering UPI-style switching, card tokenisation, real-time risk and mandates.',
      portraitAssetPath: 'shibil-das.jpg',
      email: 'shibildas@gmail.com',
      phone: '+91 9633450878',
    };
  }

  getImpactMetrics(): readonly ImpactMetric[] {
    return [
      {
        value: '21',
        suffix: ' Engineers',
        label: 'Cross-Functional Team Led',
        detail: 'Direct people management, RFC governance, Liquibase DB standards & mentorship',
        accent: 'emerald',
      },
      {
        value: '₹1–3 Cr',
        suffix: '/mo',
        label: 'Payment Volume Processed',
        detail: 'HDFC SmartGateway engine with automated reconciliation & 1,000+ GST invoices a month',
        accent: 'cyan',
      },
      {
        value: '10,000',
        suffix: '+',
        label: 'Daily Active Visitors',
        detail: '2,800+ concurrent active daily students & staff via KrakenD API Gateway',
        accent: 'indigo',
      },
      {
        value: '35',
        suffix: '% Faster',
        label: 'Engineering Lead Time',
        detail: 'Pioneered AI prompt-driven workflows (Cursor & LLMs), doubling deploy velocity',
        accent: 'emerald',
      },
    ];
  }

  getEducationRecords(): readonly EducationRecord[] {
    return [
      {
        institution: 'Packapeer Academy (Brototype)',
        period: '',
        location: 'Calicut, Kerala',
        degree: 'Intensive Full-Stack Software Engineering (MERN & Distributed Systems)',
        detail:
          'Built production-scale web applications, data structures & algorithms, and system design foundations.',
      },
      {
        institution: 'SVS College of Engineering',
        period: '',
        location: 'Coimbatore, Tamil Nadu',
        degree: 'Bachelor of Engineering (B.E.) in Mechanical Engineering',
        detail:
          'Strong quantitative foundation in systems engineering, thermodynamics, and analytical problem-solving.',
      },
    ];
  }

  getSocialChannels(): readonly SocialChannel[] {
    return [
      {
        id: 'fintech-stack',
        label: 'FinTech 4-Rail Stack',
        url: 'https://github.com/shibildas/fintech',
        handle: 'github.com/shibildas/fintech',
      },
      {
        id: 'github',
        label: 'GitHub',
        url: 'https://github.com/shibildas',
        handle: 'github.com/shibildas',
      },
      {
        id: 'linkedin',
        label: 'LinkedIn',
        url: 'https://www.linkedin.com/in/shibil-dev/',
        handle: 'linkedin.com/in/shibil-dev',
      },
      {
        id: 'medium',
        label: 'Medium Papers',
        url: 'https://medium.com/@shibildas',
        handle: 'medium.com/@shibildas',
      },
      {
        id: 'leetcode',
        label: 'LeetCode',
        url: 'https://leetcode.com/shibildev',
        handle: 'leetcode.com/shibildev',
      },
    ];
  }
}
