import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { QuizService } from '../services/quiz.service';

@Component({
    selector: 'app-quiz-grid',
    standalone: true,
    imports: [CommonModule, RouterLink],
    templateUrl: './quiz-grid.component.html'
})
export class QuizGridComponent implements OnInit {
    quizService = inject(QuizService);

    ngOnInit() {
        this.quizService.loadDocuments();
    }
}
