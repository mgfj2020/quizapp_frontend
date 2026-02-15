import { Component, inject, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { QuizService } from '../services/quiz.service';
import { DocumentService } from '../../document/services/document.service';
import { TocItem } from '../../../core/models/app.models';

interface ContentItem {
    id: number;
    title: string;
    page: number;
    level: number;
    expanded?: boolean;
    selected?: boolean;
    children?: ContentItem[];
}

@Component({
    selector: 'app-quiz-setup',
    standalone: true,
    imports: [CommonModule, RouterModule],
    templateUrl: './quiz-setup.component.html',
    styles: [`
        .setup-container {
            max-width: 1000px;
            margin: 2rem auto;
            padding: 0 1rem;
        }
        .content-card {
            background: white;
            border: 1px solid var(--border-light);
            border-radius: 4px; /* Image has sharper corners than radius-lg */
            overflow: hidden;
            box-shadow: 0 2px 4px rgba(0,0,0,0.05);
        }
        .item-row {
            display: flex;
            align-items: center;
            padding: 1rem 1.5rem;
            border-bottom: 1px solid #f0f0f0;
            transition: background 0.1s;
        }
        .item-row:last-child {
            border-bottom: none;
        }
        .item-row.child {
            padding-left: 4rem;
            border-bottom: 1px solid #f8f8f8;
        }
        .checkbox-custom {
            width: 20px;
            height: 20px;
            border: 1px solid #d1d5db;
            border-radius: 6px;
            margin-right: 1.5rem;
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: center;
            background: white;
        }
        .checkbox-custom.checked {
            background: var(--primary);
            border-color: var(--primary);
        }
        .checkbox-custom.checked::after {
            content: '✓';
            color: white;
            font-size: 12px;
        }
        .item-title {
            flex-grow: 1;
            font-size: 0.95rem;
            color: #374151;
            font-weight: 500;
        }
        .item-title.parent {
            font-weight: 700;
            color: #374151;
        }
        .item-title.active {
            color: var(--primary);
        }
        .page-info {
            font-size: 0.75rem;
            color: var(--primary);
            background: #eff6ff;
            padding: 2px 8px;
            border-radius: 4px;
            margin-right: 1.5rem;
            font-weight: 500;
            white-space: nowrap;
        }
        .page-info.child {
            color: #6b7280;
            background: none;
            font-weight: 400;
        }
        .expand-icon {
            color: #9ca3af;
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: center;
        }
        .footer-actions {
            display: flex;
            justify-content: flex-end;
            margin-top: 1.5rem;
            padding-bottom: 2rem;
        }
        .btn-create {
            background: var(--primary); /* More saturated blue */
            color: white;
            border: none;
            padding: 0.8rem 2.5rem;
            border-radius: 6px;
            font-weight: 600;
            cursor: pointer;
            font-size: 0.95rem;
            transition: all 0.2s ease;
            box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
            display: flex;
            align-items: center;
            gap: 0.75rem;
        }
        .btn-create:hover:not(:disabled) {
            background: #1d4ed8;
            transform: translateY(-1px);
            box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);
        }
        .btn-create:active:not(:disabled) {
            transform: translateY(0);
        }
        .btn-create:disabled {
            opacity: 0.7;
            cursor: not-allowed;
            background: #94a3b8;
        }
        .spinner {
            width: 18px;
            height: 18px;
            border: 2px solid rgba(255,255,255,0.3);
            border-radius: 50%;
            border-top-color: #fff;
            animation: spin 0.8s linear infinite;
        }
        @keyframes spin {
            to { transform: rotate(360deg); }
        }
    `]
})
export class QuizSetupComponent implements OnInit {
    quizService = inject(QuizService);
    documentService = inject(DocumentService);
    router = inject(Router);
    route = inject(ActivatedRoute);

    documentoId = 0;
    documentName = signal<string>('Buscando documento...');
    tableOfContents = signal<ContentItem[]>([]);
    isGenerating = signal(false);

    ngOnInit() {
        this.route.paramMap.subscribe(params => {
            const id = +(params.get('id') || 0);
            if (id) {
                this.documentoId = id;
                this.loadComponentData();
            } else {
                this.documentName.set('Error: ID inválido');
            }
        });
    }

    private async loadComponentData() {
        try {
            // 1. Cargar TOC
            const tocResponse = await this.quizService.getToc(this.documentoId);
            if (tocResponse) {
                this.tableOfContents.set(this.buildTree(tocResponse.structure));
            }

            // 2. Cargar nombre (Caché local)
            const cachedDoc = this.documentService.documents().find(d => d.id === this.documentoId);
            if (cachedDoc) {
                this.documentName.set(cachedDoc.filename);
            }

            // 3. Cargar nombre (Servidor)
            const doc = await this.documentService.getDocumentDetail(this.documentoId);
            if (doc) {
                this.documentName.set(doc.filename);
            } else if (!cachedDoc) {
                this.documentName.set('Documento no encontrado');
            }
        } catch (error) {
            console.error('Error in QuizSetupComponent:', error);
            if (this.documentName() === 'Buscando documento...') {
                this.documentName.set('Error al cargar');
            }
        }
    }

    private buildTree(items: TocItem[]): ContentItem[] {
        const itemMap = new Map<number, ContentItem>();
        const roots: ContentItem[] = [];

        // First pass: Create all items
        items.forEach(item => {
            itemMap.set(item.id, {
                id: item.id,
                title: item.titulo,
                page: item.pagina_inicio,
                level: item.nivel,
                expanded: false,
                selected: false,
                children: []
            });

        });

        // Second pass: Connect children to parents
        items.forEach(item => {
            const contentItem = itemMap.get(item.id)!;
            if (item.id_padre && itemMap.has(item.id_padre)) {
                itemMap.get(item.id_padre)!.children?.push(contentItem);
            } else {
                roots.push(contentItem);
            }
        });

        return roots;
    }

    toggleExpand(item: ContentItem) {
        item.expanded = !item.expanded;
    }

    toggleSelect(item: ContentItem) {
        item.selected = !item.selected;
        if (item.children) {
            item.children.forEach(child => child.selected = item.selected);
        }
    }

    async createExam() {
        const selectedTopicIds: number[] = [];
        const findSelected = (items: ContentItem[]) => {
            items.forEach(item => {
                if (item.selected) {
                    selectedTopicIds.push(item.id);
                }
                if (item.children) {
                    findSelected(item.children);
                }
            });
        };

        findSelected(this.tableOfContents());

        if (selectedTopicIds.length === 0) {
            alert('Por favor selecciona al menos un contenido.');
            return;
        }

        this.isGenerating.set(true);
        try {
            const result = await this.quizService.generateQuiz({
                documento_id: this.documentoId,
                selected_topic_ids: selectedTopicIds
            });

            if (result) {
                // Navigate to the newly created quiz to start it
                this.router.navigate(['/quiz/new', result.quiz_id]);
            } else {
                alert('Error al generar el examen.');
            }
        } finally {
            this.isGenerating.set(false);
        }
    }
}
