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
    isDragging = signal(false);
    selectedDocument = signal<Document | null>(null);

    ngOnInit() {
        this.documentService.loadDocuments();
    }

    onDragOver(event: DragEvent) {
        event.preventDefault();
        event.stopPropagation();
        this.isDragging.set(true);
    }

    onDragLeave(event: DragEvent) {
        event.preventDefault();
        event.stopPropagation();
        this.isDragging.set(false);
    }

    async onDrop(event: DragEvent) {
        event.preventDefault();
        event.stopPropagation();
        this.isDragging.set(false);

        const files = event.dataTransfer?.files;
        if (files && files.length > 0) {
            await this.uploadFile(files[0]);
        }
    }

    async onFileSelected(event: any) {
        const file: File = event.target.files[0];
        if (file) {
            await this.uploadFile(file);
            event.target.value = ''; // Reset input
        }
    }

    private async uploadFile(file: File) {
        this.isUploading.set(true);
        try {
            await this.documentService.uploadDocument(file);
        } catch (error) {
            console.error('Upload failed', error);
        } finally {
            this.isUploading.set(false);
        }
    }

    async showDetail(id: number) {
        const doc = await this.documentService.getDocumentDetail(id);
        if (doc) {
            this.selectedDocument.set(doc);
        }
    }

    getStatusClass(estado: string): string {
        const status = estado?.toLowerCase();
        if (status === 'completado') return 'status-green';
        if (status === 'error') return 'status-red';
        return 'status-yellow';
    }

    closeModal() {
        this.selectedDocument.set(null);
    }
}
