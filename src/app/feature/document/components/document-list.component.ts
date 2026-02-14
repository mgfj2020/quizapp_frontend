import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DocumentService } from '../services/document.service';
import { Document } from '../../../core/models/app.models';

@Component({
    selector: 'app-document-list',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './document-list.component.html'
})
export class DocumentListComponent implements OnInit {
    documentService = inject(DocumentService);
    isUploading = signal(false);
    selectedDocument = signal<Document | null>(null);

    ngOnInit() {
        this.documentService.loadDocuments();
    }

    async onFileSelected(event: any) {
        const file: File = event.target.files[0];
        if (file) {
            this.isUploading.set(true);
            try {
                await this.documentService.uploadDocument(file);
            } catch (error) {
                console.error('Upload failed', error);
            } finally {
                this.isUploading.set(false);
                event.target.value = ''; // Reset input
            }
        }
    }

    async showDetail(id: number) {
        const doc = await this.documentService.getDocumentDetail(id);
        if (doc) {
            this.selectedDocument.set(doc);
        }
    }

    closeModal() {
        this.selectedDocument.set(null);
    }
}
