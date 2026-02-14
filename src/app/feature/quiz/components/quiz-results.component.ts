import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { QuizService } from '../services/quiz.service';
import { QuizDetailOut } from '../../../core/models/app.models';

@Component({
    selector: 'app-quiz-results',
    standalone: true,
    imports: [CommonModule, RouterLink],
    templateUrl: './quiz-results.component.html'
})
export class QuizResultsComponent implements OnInit {
    route = inject(ActivatedRoute);
    quizService = inject(QuizService);

    quiz = signal<QuizDetailOut | null>(null);
    quizId = +(this.route.snapshot.paramMap.get('id') || 0);

    async ngOnInit() {
        if (this.quizId) {
            const data = await this.quizService.getQuizDetails(this.quizId);
            if (data) {
                this.quiz.set(data);
            }
        }
    }

    isCorrect(q: any, letter: string): boolean {
        return q.respuesta_correcta === letter;
    }

    isUserSelection(q: any, letter: string): boolean {
        return q.respuesta_usuario === letter;
    }
}
