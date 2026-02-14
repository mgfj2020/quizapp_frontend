import { Component } from '@angular/core';

@Component({
    selector: 'app-footer',
    standalone: true,
    template: `
    <footer style="padding: 1rem; text-align: center; border-top: 1px solid var(--border-light); color: var(--text-secondary);">
        <p>&copy; 2026 DocManager. Todos los derechos reservados.</p>
    </footer>
  `
})
export class FooterComponent { }
