import { Routes } from '@angular/router';
import { MainLayoutComponent } from './core/layout/main-layout.component';

export const routes: Routes = [
    {
        path: '',
        component: MainLayoutComponent,
        children: [
            {
                path: '',
                redirectTo: 'dashboard',
                pathMatch: 'full'
            },
            {
                path: '',
                loadChildren: () => import('./feature/quiz/router').then(m => m.QUIZ_ROUTES)
            },
            {
                path: '',
                loadChildren: () => import('./feature/document/router').then(m => m.DOCUMENT_ROUTES)
            }
        ]
    },
    { path: '**', redirectTo: '' }
];

