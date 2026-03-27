import { useMutation, useQueryClient } from '@tanstack/react-query';
import { ImageService } from '../api/imageService';
import type { ImageUploadPayload } from '../types/image';

/**
 * Módulo de Estado: Hook especializado para upload.
 * Utiliza o conceito de "Mutation" porque estamos alterando dados no servidor (POST).
 */
export const useImageUpload = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (payload: ImageUploadPayload) => ImageService.uploadImage(payload),
        onSuccess: () => {
            // Quando a galeria estiver pronta, isso forçará a tela a recarregar as imagens automaticamente
            queryClient.invalidateQueries({ queryKey: ['images'] });
        },
    });
};