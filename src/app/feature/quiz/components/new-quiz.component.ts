import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { QuizService } from '../services/quiz.service';

@Component({
    selector: 'app-new-quiz',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './new-quiz.component.html'
})
export class NewQuizComponent {
    quizService = inject(QuizService);
}
