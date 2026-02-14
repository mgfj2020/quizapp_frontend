import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { QuizService } from '../services/quiz.service';
import { DocumentService } from '../../document/services/document.service';

@Component({
    selector: 'app-quiz-history',
    standalone: true,
    imports: [CommonModule, RouterLink],
    templateUrl: './quiz-history.component.html'
})
export class QuizHistoryComponent implements OnInit {
    route = inject(ActivatedRoute);
    quizService = inject(QuizService);
    documentService = inject(DocumentService);

    documentoId = +(this.route.snapshot.paramMap.get('id') || 0);
    filename = 'Cargando...';

    async ngOnInit() {
        if (this.documentoId) {
            this.quizService.loadQuizHistory(this.documentoId);
            const doc = await this.documentService.getDocumentDetail(this.documentoId);
            if (doc) {
                this.filename = doc.filename;
            }
        }
    }
}
