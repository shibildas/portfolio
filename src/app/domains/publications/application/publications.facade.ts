import { Injectable, inject, signal } from '@angular/core';
import { PublicationsRepository } from '../infrastructure/publications.repository';

@Injectable({ providedIn: 'root' })
export class PublicationsFacade {
  private readonly repo = inject(PublicationsRepository);
  readonly papers = signal(this.repo.getPublishedPapers()).asReadonly();
}
