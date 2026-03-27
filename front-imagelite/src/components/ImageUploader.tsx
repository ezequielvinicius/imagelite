import { useState, useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { useImageUpload } from '../hooks/useImageUpload';
import { UploadCloud, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';

export function ImageUploader() {
    const [file, setFile] = useState<File | null>(null);
    const [name, setName] = useState('');
    const [tags, setTags] = useState('');
    const { mutate: uploadImage, isPending, isSuccess, isError, reset } = useImageUpload();

    const onDrop = useCallback((acceptedFiles: File[]) => {
        if (acceptedFiles.length > 0) {
            let selectedFile = acceptedFiles[0];
            if (!selectedFile.name.includes('.')) {
                selectedFile = new File([selectedFile], `${selectedFile.name}.dcm`, { type: 'application/dicom' });
            }
            setFile(selectedFile);
            reset();
        }
    }, [reset]);

    const { getRootProps, getInputProps, isDragActive } = useDropzone({
        onDrop, maxFiles: 1, accept: { 'image/jpeg': ['.jpeg', '.jpg'], 'image/png': ['.png'], 'application/dicom': ['.dcm'], 'application/octet-stream': [] }
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!file || !name.trim()) return;
        const parsedTags = tags.split(',').map(tag => tag.trim()).filter(tag => tag !== '');
        uploadImage({ file, name, tags: parsedTags });
    };

    return (
        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 w-full transition-colors">
            <h2 className="text-xl font-bold mb-4 text-gray-800 dark:text-white">Upload de Exame</h2>

            <form onSubmit={handleSubmit} className="space-y-6">
                <div {...getRootProps()} className={`border-2 border-dashed rounded-lg py-12 px-4 flex flex-col items-center justify-center cursor-pointer transition-colors
                    ${isDragActive ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20' : 'border-gray-300 dark:border-gray-600 bg-gray-50/50 dark:bg-gray-900/50 hover:bg-gray-100 dark:hover:bg-gray-700'}`}>
                    <input {...getInputProps()} />
                    <UploadCloud className={`w-10 h-10 mb-3 ${isDragActive ? 'text-blue-500' : 'text-gray-400'}`} />
                    {file ? (
                        <p className="text-sm font-medium text-gray-700 dark:text-gray-300">Arquivo selecionado: <span className="text-blue-600 dark:text-blue-400">{file.name}</span></p>
                    ) : (
                        <p className="text-sm text-gray-500 dark:text-gray-400">Arraste e solte seus arquivos DICOM/JPEG aqui, ou clique para selecionar.</p>
                    )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Nome do Exame <span className="text-red-500">*</span></label>
                        <input type="text" required value={name} onChange={(e) => setName(e.target.value)} placeholder="Ex: Ressonância Joelho"
                            className="w-full border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 dark:text-white rounded-md p-2.5 focus:ring-2 focus:ring-blue-500 focus:outline-none transition-colors" disabled={isPending} />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Tags (separadas por vírgula)</label>
                        <input type="text" value={tags} onChange={(e) => setTags(e.target.value)} placeholder="Ex: dicom, pacienteX"
                            className="w-full border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 dark:text-white rounded-md p-2.5 focus:ring-2 focus:ring-blue-500 focus:outline-none transition-colors" disabled={isPending} />
                    </div>
                </div>

                {isError && <div className="p-3 bg-red-50 dark:bg-red-900/30 text-red-700 dark:text-red-400 rounded flex items-center gap-2 text-sm"><AlertCircle className="w-5 h-5" /><span>Erro ao fazer upload.</span></div>}
                {isSuccess && <div className="p-3 bg-green-50 dark:bg-green-900/30 text-green-700 dark:text-green-400 rounded flex items-center gap-2 text-sm"><CheckCircle className="w-5 h-5" /><span>Upload concluído!</span></div>}

                <button type="submit" disabled={!file || !name.trim() || isPending}
                    className="w-full bg-blue-800 hover:bg-blue-900 dark:bg-blue-600 dark:hover:bg-blue-700 text-white font-medium py-3 px-4 rounded-full transition-colors disabled:opacity-50 flex justify-center items-center gap-2 shadow-sm">
                    {isPending ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Enviar Imagem'}
                </button>
            </form>
        </div>
    );
}
