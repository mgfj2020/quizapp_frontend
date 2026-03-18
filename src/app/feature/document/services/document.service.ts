import { Injectable, signal, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Document, ApiResponse } from '../../../core/models/app.models';
import { firstValueFrom } from 'rxjs';
import { ConfigService } from '../../../core/services/config.service';

@Injectable({
    providedIn: 'root'
})
export class DocumentService {
    private http = inject(HttpClient);
    private configService = inject(ConfigService);
    
    private get apiUrl() {
        return `${this.configService.apiUrl}/documentos`;
    }

    documents = signal<Document[]>([]);

    async loadDocuments() {
        try {
            const response = await firstValueFrom(
                this.http.get<ApiResponse<Document[]>>(`${this.apiUrl}/list`)
            );
            if (response.success) {
                this.documents.set(response.data);
            }
        } catch (error) {
            console.error('Error loading documents:', error);
        }
    }

    async uploadDocument(file: File) {
        try {
            const formData = new FormData();
            formData.append('file', file);

            const response = await firstValueFrom(
                this.http.post<ApiResponse<any>>(`${this.apiUrl}/upload`, formData)
            );

            if (response.success) {
                await this.loadDocuments();
            }
            return response;
        } catch (error) {
            console.error('Error uploading document:', error);
            throw error;
        }
    }

    async getDocumentDetail(id: number): Promise<Document | null> {
        try {
            const response = await firstValueFrom(
                this.http.get<ApiResponse<Document>>(`${this.apiUrl}/show/${id}`)
            );
            return response.success ? response.data : null;
        } catch (error) {
            console.error('Error fetching document detail:', error);
            return null;
        }
    }

    getFileType(filename: string): string {
        const ext = filename.split('.').pop()?.toUpperCase() || '';
        if (['PDF'].includes(ext)) return 'PDF';
        if (['DOC', 'DOCX'].includes(ext)) return 'DOC';
        if (['XLS', 'XLSX'].includes(ext)) return 'XLS';
        return ext || 'FILE';
    }

    formatSize(bytes: number): string {
        if (bytes === 0) return '0 Bytes';
        const k = 1024;
        const sizes = ['Bytes', 'KB', 'MB', 'GB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
    }
}
