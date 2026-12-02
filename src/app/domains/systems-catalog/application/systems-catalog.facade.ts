import { Injectable, computed, inject, signal } from '@angular/core';
import { SystemCategory } from '../domain/system-project.models';
import { SystemsCatalogRepository } from '../infrastructure/systems-catalog.repository';
import { SoundEngineService } from '../../../core/audio/sound-engine.service';

@Injectable({ providedIn: 'root' })
export class SystemsCatalogFacade {
  private readonly repo = inject(SystemsCatalogRepository);
  private readonly sound = inject(SoundEngineService);

  readonly categories: readonly SystemCategory[] = ['ALL', 'FINTECH', 'DISTRIBUTED', 'FULLSTACK'];
  readonly activeCategory = signal<SystemCategory>('ALL');
  private readonly allSystems = signal(this.repo.getAllSystems());

  readonly filteredSystems = computed(() => {
    const cat = this.activeCategory();
    const list = this.allSystems();
    if (cat === 'ALL') return list;
    return list.filter((p) => p.category === cat);
  });

  selectCategory(cat: SystemCategory): void {
    this.sound.play('click');
    this.activeCategory.set(cat);
  }
}
