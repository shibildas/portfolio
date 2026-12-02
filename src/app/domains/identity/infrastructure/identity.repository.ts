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
      roleTitle: 'Lead Software Engineer',
      location: 'Bengaluru, Karnataka',
      availabilityStatus: 'Available for Staff / Lead Roles',
      heroHeadlinePrefix: 'Engineering',
      heroHeadlineAccent: 'Systems That Scale.',
      signatureQuote:
        'Progressed from Junior to Lead Software Engineer in 3+ years by combining deep distributed-systems rigor with AI-accelerated engineering velocity (+35% faster delivery).',
      executiveSummary:
        'Lead Software Engineer directing a 21-member cross-functional engineering team and architecting fault-tolerant distributed backends, RabbitMQ (AMQP) event buses, KrakenD API gateways, and mission-critical FinTech pipelines processing ₹1–3 Cr/month with zero payment leakage.',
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
        detail: 'Zero payment leakage via HDFC SmartGateway & ~1,000 automated monthly tax invoices',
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
        period: 'Sep 2022 – Jul 2023',
        location: 'Calicut, Kerala',
        degree: 'Intensive Full-Stack Software Engineering (MERN & Distributed Systems)',
        detail:
          'Built production-scale web applications, data structures & algorithms, and system design foundations.',
      },
      {
        institution: 'SVS College of Engineering',
        period: '2009 – 2013',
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
