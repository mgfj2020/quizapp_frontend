import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { QuizService } from '../services/quiz.service';

@Component({
    selector: 'app-quiz-history',
    standalone: true,
    imports: [CommonModule, RouterLink],
    templateUrl: './quiz-history.component.html'
})
export class QuizHistoryComponent {
    route = inject(ActivatedRoute);
    quizService = inject(QuizService);

    // In a real app we'd fetch specific history based on route params
    quizId = this.route.snapshot.paramMap.get('id');
}
