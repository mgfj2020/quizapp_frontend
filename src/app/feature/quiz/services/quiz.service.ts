import { Injectable, signal, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Quiz, QuizQuestion, Document, ApiResponse, QuizListOut, HistoryQuiz, QuizDetailOut, DocumentTocOut, QuizGenerateIn, QuizGenerateOut, QuizSubmitIn, QuizSubmitOut } from '../../../core/models/app.models';
import { firstValueFrom } from 'rxjs';
import { ConfigService } from '../../../core/services/config.service';

@Injectable({
    providedIn: 'root'
})
export class QuizService {
    private http = inject(HttpClient);
    private configService = inject(ConfigService);
    
    private get apiUrl() {
        return `${this.configService.apiUrl}/documentos`;
    }

    documents = signal<Document[]>([]);
    historyQuizzes = signal<HistoryQuiz[]>([]);

    async loadDocuments() {
        try {
            const response = await firstValueFrom(
                this.http.get<ApiResponse<Document[]>>(`${this.apiUrl}/list`)
            );
            if (response.success) {
                // Solo mostramos documentos con estado 'completado' en la sección de pruebas.
                const processedDocs = response.data.filter(doc =>
                    doc.estado?.toLowerCase() === 'completado'
                );
                this.documents.set(processedDocs);
            }
        } catch (error) {
            console.error('Error loading documents for quiz:', error);
        }
    }

    async loadQuizHistory(documentoId: number) {
        try {
            const response = await firstValueFrom(
                this.http.get<ApiResponse<QuizListOut>>(`${this.apiUrl}/${documentoId}/quizzes`)
            );
            if (response.success) {
                this.historyQuizzes.set(response.data.quizzes);
            }
        } catch (error) {
            console.error('Error loading quiz history:', error);
        }
    }

    async getQuizDetails(quizId: number) {
        try {
            const response = await firstValueFrom(
                this.http.get<ApiResponse<QuizDetailOut>>(`${this.apiUrl}/quiz/${quizId}`)
            );
            if (response.success) {
                return response.data;
            }
            return null;
        } catch (error) {
            console.error('Error fetching quiz details:', error);
            return null;
        }
    }

    async getToc(documentoId: number) {
        try {
            const response = await firstValueFrom(
                this.http.get<ApiResponse<DocumentTocOut>>(`${this.apiUrl}/${documentoId}/toc`)
            );
            if (response.success) {
                return response.data;
            }
            return null;
        } catch (error) {
            console.error('Error fetching TOC:', error);
            return null;
        }
    }

    async generateQuiz(data: QuizGenerateIn) {
        try {
            const response = await firstValueFrom(
                this.http.post<ApiResponse<QuizGenerateOut>>(`${this.apiUrl}/generate-quiz`, data)
            );
            if (response.success) {
                return response.data;
            }
            return null;
        } catch (error) {
            console.error('Error generating quiz:', error);
            return null;
        }
    }

    async submitQuiz(data: QuizSubmitIn) {
        try {
            const response = await firstValueFrom(
                this.http.post<ApiResponse<QuizSubmitOut>>(`${this.apiUrl}/submit-quiz`, data)
            );
            if (response.success) {
                return response.data;
            }
            return null;
        } catch (error) {
            console.error('Error submitting quiz:', error);
            return null;
        }
    }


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
