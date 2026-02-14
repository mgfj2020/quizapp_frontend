import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { QuizService } from '../services/quiz.service';
import { QuizDetailOut, QuizQuestion } from '../../../core/models/app.models';

@Component({
    selector: 'app-new-quiz',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './new-quiz.component.html'
})
export class NewQuizComponent implements OnInit {
    quizService = inject(QuizService);
    route = inject(ActivatedRoute);
    router = inject(Router);

    quizId = +(this.route.snapshot.paramMap.get('id') || 0);
    quiz = signal<QuizDetailOut | null>(null);
    currentIndex = signal(0);
    userAnswers = new Map<number, string>();

    async ngOnInit() {
        if (this.quizId) {
            const data = await this.quizService.getQuizDetails(this.quizId);
            if (data) {
                this.quiz.set(data);
                this.updateCurrentQuestion();
            }
        }
    }

    updateCurrentQuestion() {
        const q = this.quiz();
        if (q && q.preguntas[this.currentIndex()]) {
            const currentQ = q.preguntas[this.currentIndex()];
            const selectedLetter = this.userAnswers.get(currentQ.id);

            this.quizService.currentQuestion.set({
                id: this.currentIndex() + 1,
                total: q.total_preguntas,
                category: currentQ.chapter || 'EXAMEN',
                text: currentQ.pregunta,
                options: [
                    { letter: 'A', text: currentQ.opcion_a, selected: selectedLetter === 'A' },
                    { letter: 'B', text: currentQ.opcion_b, selected: selectedLetter === 'B' },
                    { letter: 'C', text: currentQ.opcion_c, selected: selectedLetter === 'C' },
                    { letter: 'D', text: currentQ.opcion_d, selected: selectedLetter === 'D' }
                ]
            });
        }
    }

    selectOption(letter: string) {
        const q = this.quiz();
        if (q) {
            const currentQ = q.preguntas[this.currentIndex()];
            this.userAnswers.set(currentQ.id, letter);
            this.updateCurrentQuestion();
        }
    }

    async next() {
        const q = this.quiz();
        if (q && this.currentIndex() < q.total_preguntas - 1) {
            this.currentIndex.update(i => i + 1);
            this.updateCurrentQuestion();
        } else {
            await this.submitQuiz();
        }
    }

    async submitQuiz() {
        const q = this.quiz();
        if (!q) return;

        const respuestas = Array.from(this.userAnswers.entries()).map(([pregunta_id, respuesta_usuario]) => ({
            pregunta_id,
            respuesta_usuario
        }));

        const result = await this.quizService.submitQuiz({
            quiz_id: this.quizId,
            respuestas
        });

        if (result) {
            this.router.navigate(['/quiz/results', this.quizId]);
        } else {
            alert('Error al enviar el examen.');
        }
    }


    previous() {
        if (this.currentIndex() > 0) {
            this.currentIndex.update(i => i - 1);
            this.updateCurrentQuestion();
        }
    }
}

