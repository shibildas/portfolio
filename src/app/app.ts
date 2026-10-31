import { Component } from '@angular/core';
import { PortfolioHomePage } from './ui/pages/portfolio-home/portfolio-home.page';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [PortfolioHomePage],
  templateUrl: './app.html',
})
export class App {}
