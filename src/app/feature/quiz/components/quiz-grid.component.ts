import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { QuizService } from '../services/quiz.service';

@Component({
    selector: 'app-quiz-grid',
    standalone: true,
    imports: [CommonModule, RouterLink],
    templateUrl: './quiz-grid.component.html'
})
export class QuizGridComponent {
    quizService = inject(QuizService);
}
