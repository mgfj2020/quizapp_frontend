import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DocumentService } from '../services/document.service';

@Component({
    selector: 'app-document-list',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './document-list.component.html'
})
export class DocumentListComponent {
    documentService = inject(DocumentService);
}
