import { Component, inject, OnInit, signal } from '@angular/core';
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
    private route = inject(ActivatedRoute);
    quizService = inject(QuizService);
    documentService = inject(DocumentService);

    documentoId = 0;
    filename = signal<string>('Buscando documento...');

    ngOnInit() {
        // Usamos params observable para detectar cambios si se navega entre documentos
        this.route.paramMap.subscribe(params => {
            const id = +(params.get('id') || 0);
            if (id) {
                this.documentoId = id;
                this.loadComponentData();
            } else {
                this.filename.set('Error: ID inválido');
            }
        });
    }

    private async loadComponentData() {
        try {
            // 1. Cargar historial (no bloquea el nombre)
            this.quizService.loadQuizHistory(this.documentoId);

            // 2. Buscar nombre en el "caché" local del servicio si existe
            const docs = this.documentService.documents();
            const cachedDoc = docs.find(d => d.id === this.documentoId);

            if (cachedDoc) {
                this.filename.set(cachedDoc.filename);
            }

            // 3. Consultar detalle al servidor para asegurar el nombre (o si no hay caché)
            const doc = await this.documentService.getDocumentDetail(this.documentoId);
            if (doc) {
                this.filename.set(doc.filename);
            } else if (!cachedDoc) {
                this.filename.set('Documento no encontrado');
            }
        } catch (error) {
            console.error('Error in QuizHistoryComponent:', error);
            if (this.filename() === 'Buscando documento...') {
                this.filename.set('Error al cargar');
            }
        }
    }
}
