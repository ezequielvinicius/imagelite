import { apiClient } from './apiClient';
import type { ImageDTO, ImageUploadPayload } from '../types/image';

/**
 * Módulo de Integração: Isola a comunicação HTTP.
 * Qualquer alteração no contrato do Spring Boot reflete apenas aqui.
 */
export const ImageService = {
    // Envia o arquivo DICOM/JPEG como multipart/form-data
    uploadImage: async (payload: ImageUploadPayload): Promise<void> => {
        const formData = new FormData();
        formData.append('file', payload.file);
        formData.append('name', payload.name);
        
        // O Spring Boot mapeia List<String> a partir de múltiplas chaves 'tags'
        payload.tags.forEach(tag => {
            if (tag.trim()) formData.append('tags', tag.trim());
        });

        await apiClient.post('/images', formData, {
            headers: {
                'Content-Type': 'multipart/form-data'
            }
        });
    },

    // Busca a lista de imagens para a galeria
    getImages: async (extension?: string, query?: string): Promise<ImageDTO[]> => {
        const response = await apiClient.get<ImageDTO[]>('/images', {
            params: { extension, query }
        });
        return response.data;
    }
};