import { Injectable, inject, signal } from '@angular/core';
import { IdentityRepository } from '../infrastructure/identity.repository';

@Injectable({ providedIn: 'root' })
export class IdentityFacade {
  private readonly repo = inject(IdentityRepository);

  readonly profile = signal(this.repo.getExecutiveProfile()).asReadonly();
  readonly metrics = signal(this.repo.getImpactMetrics()).asReadonly();
  readonly education = signal(this.repo.getEducationRecords()).asReadonly();
  readonly socials = signal(this.repo.getSocialChannels()).asReadonly();
}
