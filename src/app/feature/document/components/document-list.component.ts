import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DocumentService } from '../services/document.service';

@Component({
    selector: 'app-document-list',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './document-list.component.html'
})
export class DocumentListComponent implements OnInit {
    documentService = inject(DocumentService);
    isUploading = signal(false);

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
}
