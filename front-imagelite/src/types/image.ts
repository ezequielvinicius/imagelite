/**
 * Tipos para comunicação com o backend Spring Boot (ImageLite API)
 */

// Este é o espelho exato do seu ImageDTO.java
export interface ImageDTO {
    url: string;
    name: string;
    extension: string;
    size: number;
    upload: string; // LocalDate no Java vira string no JSON
}

export interface ImageUploadPayload {
    file: File;
    name: string;
    tags: string[];
}