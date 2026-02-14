import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { QuizService } from '../services/quiz.service';

interface ContentItem {
    id: string;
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
            background: #93c5fd; /* Light blue like the button in image */
            color: white;
            border: none;
            padding: 0.6rem 2.5rem;
            border-radius: 4px;
            font-weight: 600;
            cursor: pointer;
            font-size: 0.85rem;
        }
        .btn-create:hover {
            background: #60a5fa;
        }
    `]
})
export class QuizSetupComponent {
    quizService = inject(QuizService);
    router = inject(Router);

    tableOfContents = signal<ContentItem[]>([
        { id: '1', title: 'Prefacio', page: 5, level: 0, expanded: false, selected: false },
        {
            id: '2', title: 'Introducción', page: 7, level: 0, expanded: true, selected: false,
            children: [
                { id: '2.1', title: 'Agilidad', page: 7, level: 1, selected: false },
                { id: '2.2', title: 'Procesos y gestión predictiva', page: 9, level: 1, selected: false },
                { id: '2.3', title: 'El Manifiesto Ágil', page: 13, level: 1, selected: false },
                { id: '2.4', title: 'Origen de scrum', page: 14, level: 1, selected: false },
                { id: '2.5', title: 'Desmontando la gestión de proyectos', page: 16, level: 1, selected: false },
                { id: '2.6', title: 'Ingeniería secuencial', page: 18, level: 1, selected: false },
                { id: '2.7', title: 'Gestión evolutiva: ingeniería concurrente y agilidad', page: 18, level: 1, selected: false },
                { id: '2.8', title: 'Scrum', page: 19, level: 1, selected: false },
            ]
        },
        { id: '3', title: 'PARTE I: EL CICLO SCRUM', page: 21, level: 0, expanded: false, selected: false },
        { id: '4', title: 'PARTE II: PRINCIPIOS Y VALORES', page: 44, level: 0, expanded: false, selected: false },
        { id: '5', title: 'APÉNDICE', page: 53, level: 0, expanded: false, selected: false },
    ]);

    toggleExpand(item: ContentItem) {
        item.expanded = !item.expanded;
    }

    toggleSelect(item: ContentItem) {
        item.selected = !item.selected;
        if (item.children) {
            item.children.forEach(child => child.selected = item.selected);
        }
    }

    createExam() {
        // Logic to create exam
        this.router.navigate(['/quiz/new']);
    }
}
