import { Injectable, signal } from '@angular/core';
import { Quiz, QuizQuestion } from '../../../core/models/app.models';

@Injectable({
    providedIn: 'root'
})
export class QuizService {
    gridQuizzes = signal<Quiz[]>([
        {
            id: '1',
            filename: 'scrum_master.pdf',
            pageCount: 24,
            quizVersion: '2.1',
            status: 'Disponible'
        },
        {
            id: '2',
            filename: 'especificaciones.pdf',
            pageCount: 12,
            quizVersion: '1.0',
            status: 'Disponible'
        },
        {
            id: '3',
            filename: 'guia_estilo.pdf',
            pageCount: 48,
            quizVersion: '3.5',
            status: 'Disponible'
        }
    ]);

    historyQuizzes = signal<Quiz[]>([
        {
            id: '1-1',
            filename: 'scrum_master.pdf',
            pageCount: 24,
            quizVersion: '2.1',
            status: 'Disponible',
            generatedDate: '2024-02-13 10:19:51',
            score: '8/10'
        },
        {
            id: '1-2',
            filename: 'scrum_master.pdf',
            pageCount: 24,
            quizVersion: '2.1',
            status: 'Disponible',
            generatedDate: '2024-02-12 17:54:15',
            score: '0/10'
        },
        {
            id: '1-3',
            filename: 'scrum_master.pdf',
            pageCount: 24,
            quizVersion: '2.1',
            status: 'Disponible',
            generatedDate: '2024-02-12 17:48:32',
            score: '5/10'
        }
    ]);

    currentQuestion = signal<QuizQuestion>({
        id: 1,
        total: 10,
        category: 'GESTIÓN DE PROBLEMAS',
        text: '¿Cuál es el propósito principal de los diagramas de árbol en la gestión de problemas?',
        options: [
            { letter: 'A', text: 'Enumerar sub-causas de un problema.' },
            { letter: 'B', text: 'Alcanzar conclusiones positivas sobre una solución.', selected: true, isCorrect: true },
            { letter: 'C', text: 'Medir la eficiencia de un equipo de trabajo.' },
            { letter: 'D', text: 'Controlar el avance de un proyecto.' }
        ]
    });
}
