import { Routes } from '@angular/router';

export const DOCUMENT_ROUTES: Routes = [
    {
        path: 'documents',
        loadComponent: () => import('./components/document-list.component').then(m => m.DocumentListComponent)
    }
];
