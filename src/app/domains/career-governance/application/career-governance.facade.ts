import { Injectable, inject, signal } from '@angular/core';
import { CareerRepository } from '../infrastructure/career.repository';

@Injectable({ providedIn: 'root' })
export class CareerGovernanceFacade {
  private readonly repo = inject(CareerRepository);

  readonly experiences = signal(this.repo.getExperienceTimeline()).asReadonly();
  readonly skillGroups = signal(this.repo.getSkillGroups()).asReadonly();
}
