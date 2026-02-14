export interface ApiResponse<T> {
    success: boolean;
    message: string;
    data: T;
    error?: string;
}

export interface Document {
    id: number;
    filename: string;
    upload_date: string;
    checksum: string;
    size: number;
    estado: string;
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

export interface HistoryQuiz {
    id: number;
    nombre: string;
    fecha_creacion: string;
    aciertos: number;
    total_preguntas: number;
}

export interface QuizListOut {
    quizzes: HistoryQuiz[];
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
export interface QuestionDetail {
    id: number;
    pregunta: string;
    opcion_a: string;
    opcion_b: string;
    opcion_c: string;
    opcion_d: string;
    respuesta_correcta: string;
    respuesta_usuario?: string;
    explicacion?: string;
    chapter?: string;
    sub_chapter?: string;
}

export interface QuizDetailOut {
    id: number;
    nombre: string;
    fecha_creacion: string;
    aciertos: number;
    total_preguntas: number;
    preguntas: QuestionDetail[];
}
