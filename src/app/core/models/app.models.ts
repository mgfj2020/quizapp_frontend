export interface Document {
    id: string;
    name: string;
    type: 'PDF' | 'DOC' | 'XLS';
    date: string;
    size: string;
    category: string;
}

export interface Quiz {
    id: string;
    filename: string;
    pageCount: number;
    quizVersion: string;
    status: 'Disponible' | 'Pendiente';
    generatedDate?: string; // For history
    score?: string; // For history e.g., "8/10"
}

export interface QuizOption {
    letter: string;
    text: string;
    selected?: boolean;
    isCorrect?: boolean;
}

export interface QuizQuestion {
    id: number;
    total: number;
    category: string;
    text: string;
    options: QuizOption[];
}
