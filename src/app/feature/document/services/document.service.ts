import { Injectable, signal } from '@angular/core';
import { Document } from '../../../core/models/app.models';

@Injectable({
    providedIn: 'root'
})
export class DocumentService {
    documents = signal<Document[]>([
        {
            id: '1',
            name: 'manual_usuario.pdf',
            type: 'PDF',
            category: 'Contratos Legales',
            date: '12 Oct 2023, 14:30',
            size: '2.4 MB'
        },
        {
            id: '2',
            name: 'especificaciones.docx',
            type: 'DOC',
            category: 'Finanzas',
            date: '15 Oct 2023, 09:15',
            size: '845 KB'
        }
    ]);
}
