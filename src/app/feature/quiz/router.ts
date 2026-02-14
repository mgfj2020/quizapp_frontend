import { Routes } from '@angular/router';

export const QUIZ_ROUTES: Routes = [
    {
        path: 'dashboard',
        loadComponent: () => import('./components/dashboard.component').then(m => m.DashboardComponent)
    },
    {
        path: 'quiz',
        loadComponent: () => import('./components/quiz-grid.component').then(m => m.QuizGridComponent)
    },
    {
        path: 'quiz/:id/history',
        loadComponent: () => import('./components/quiz-history.component').then(m => m.QuizHistoryComponent)
    },
    {
        path: 'quiz/new/:id',
        loadComponent: () => import('./components/new-quiz.component').then(m => m.NewQuizComponent)
    },

    {
        path: 'quiz/:id/setup',
        loadComponent: () => import('./components/quiz-setup.component').then(m => m.QuizSetupComponent)
    },
    {
        path: 'quiz/:id/results',
        loadComponent: () => import('./components/quiz-results.component').then(m => m.QuizResultsComponent)
    }
];
