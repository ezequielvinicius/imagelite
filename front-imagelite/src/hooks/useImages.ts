import { useQuery } from '@tanstack/react-query';
import { ImageService } from '../api/imageService';

/**
 * Módulo de Estado: Hook especializado para buscar e fazer cache da lista de imagens.
 */
export const useImages = (extension?: string, query?: string) => {
    return useQuery({
        queryKey: ['images', extension, query], // A chave do cache (se o upload mudar os dados, o cache invalida)
        queryFn: () => ImageService.getImages(extension, query),
        staleTime: 1000 * 60 * 5, // Mantém o cache fresco por 5 minutos
    });
};