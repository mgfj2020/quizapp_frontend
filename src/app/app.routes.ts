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
                path: 'dashboard',
                loadComponent: () => import('./feature/quiz/components/dashboard.component').then(m => m.DashboardComponent)
            },
            {
                path: 'documents',
                loadComponent: () => import('./feature/document/components/document-list.component').then(m => m.DocumentListComponent)
            },
            {
                path: 'quiz',
                loadComponent: () => import('./feature/quiz/components/quiz-grid.component').then(m => m.QuizGridComponent)
            },
            {
                path: 'quiz/:id/history',
                loadComponent: () => import('./feature/quiz/components/quiz-history.component').then(m => m.QuizHistoryComponent)
            },
            {
                path: 'quiz/new',
                loadComponent: () => import('./feature/quiz/components/new-quiz.component').then(m => m.NewQuizComponent)
            }
        ]
    },
    { path: '**', redirectTo: '' }
];
