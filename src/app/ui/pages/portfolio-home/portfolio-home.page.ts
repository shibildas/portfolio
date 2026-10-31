import { Component } from '@angular/core';
import { CosmicShellTemplate } from '../../templates/cosmic-shell/cosmic-shell.template';
import { HeroBannerOrganism } from '../../organisms/hero-banner/hero-banner.organism';
import { EventPipelineLabOrganism } from '../../organisms/event-pipeline-lab/event-pipeline-lab.organism';
import { SystemsShowcaseOrganism } from '../../organisms/systems-showcase/systems-showcase.organism';
import { PublicationsShowcaseOrganism } from '../../organisms/publications-showcase/publications-showcase.organism';
import { CareerTimelineOrganism } from '../../organisms/career-timeline/career-timeline.organism';
import { RepertoireMatrixOrganism } from '../../organisms/repertoire-matrix/repertoire-matrix.organism';
import { ContactVaultOrganism } from '../../organisms/contact-vault/contact-vault.organism';

@Component({
  selector: 'app-portfolio-home-page',
  standalone: true,
  imports: [
    CosmicShellTemplate,
    HeroBannerOrganism,
    EventPipelineLabOrganism,
    SystemsShowcaseOrganism,
    PublicationsShowcaseOrganism,
    CareerTimelineOrganism,
    RepertoireMatrixOrganism,
    ContactVaultOrganism,
  ],
  template: `
    <app-cosmic-shell>
      <app-hero-banner />
      <app-event-pipeline-lab />
      <app-systems-showcase />
      <app-publications-showcase />
      <app-career-timeline />
      <app-repertoire-matrix />
      <app-contact-vault />
    </app-cosmic-shell>
  `,
})
export class PortfolioHomePage {}
