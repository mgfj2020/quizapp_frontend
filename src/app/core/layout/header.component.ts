import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
    selector: 'app-header',
    standalone: true,
    imports: [RouterLink, RouterLinkActive],
    template: `
    <header class="app-header">
        <div class="brand" routerLink="/" style="cursor: pointer;">
            <span class="brand-icon"></span>
            <span>DocManager</span>
        </div>
        <div style="display: flex; gap: 1rem;">
            <div style="width: 32px; height: 32px; background: #e5e7eb; border-radius: 50%;"></div>
        </div>
    </header>
    <div class="sub-nav">
        <a routerLink="/documents" routerLinkActive="active">Documentos</a>
        <a routerLink="/quiz" routerLinkActive="active">Exámenes</a>
    </div>
  `
})
export class HeaderComponent { }
