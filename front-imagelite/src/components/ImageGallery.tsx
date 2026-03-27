import { useNavigate } from 'react-router-dom';
import { useImages } from '../hooks/useImages';
import { Activity, Loader2, Search, Filter } from 'lucide-react';
import type { ImageDTO } from '../types/image';

export function ImageGallery() {
    const { data: images, isLoading, isError } = useImages();
    const navigate = useNavigate();

    if (isLoading) return <div className="flex justify-center py-10"><Loader2 className="w-8 h-8 animate-spin text-blue-500" /></div>;
    if (isError) return <div className="text-center py-10 text-red-500">Erro ao carregar a galeria.</div>;
    if (!images || images.length === 0) return <div className="text-center py-10 text-gray-500 dark:text-gray-400">Nenhum exame.</div>;

    const isWebImage = (ext: string) => ['PNG', 'JPEG', 'JPG', 'GIF'].includes(ext?.toUpperCase());

    return (
        <div className="w-full">
            {/* BARRA DE FILTROS (UI Visual baseada no Design) */}
            <div className="flex flex-col md:flex-row gap-4 justify-between items-center mb-6 bg-white dark:bg-gray-800 p-4 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 transition-colors">
                <div className="relative flex-1 w-full">
                    <Search className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input type="text" placeholder="Pesquisar exames..." className="w-full pl-10 pr-4 py-2 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-md outline-none focus:ring-2 focus:ring-blue-500 dark:text-white" />
                </div>
                <div className="flex gap-2 w-full md:w-auto">
                    <select className="px-4 py-2 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-md outline-none dark:text-white"><option>Data</option></select>
                    <select className="px-4 py-2 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-md outline-none dark:text-white"><option>Tipo</option></select>
                    <select className="px-4 py-2 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-md outline-none dark:text-white"><option>Status</option></select>
                    <button className="flex items-center gap-2 px-4 py-2 border border-gray-200 dark:border-gray-700 rounded-md hover:bg-gray-50 dark:hover:bg-gray-700 dark:text-white transition-colors">
                        <Filter className="w-4 h-4" /> Filtrar
                    </button>
                </div>
            </div>

            <h2 className="text-xl font-bold mb-4 text-gray-800 dark:text-white">Galeria de Exames</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {images.map((img: ImageDTO) => {
                    const canRenderAsImage = isWebImage(img.extension);

                    return (
                    <div key={img.url} className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl overflow-hidden shadow-sm flex flex-col transition-colors">
                        
                        {/* Área do Ícone/Preview */}
                        <div className="h-40 bg-gray-100 dark:bg-gray-900 flex items-center justify-center relative border-b border-gray-100 dark:border-gray-700">
                            {!canRenderAsImage ? (
                                <div className="flex flex-col items-center justify-center text-gray-600 dark:text-gray-300">
                                    <Activity className="w-10 h-10 mb-2" />
                                    <span className="font-semibold text-sm">Formato Médico</span>
                                    <span className="text-xs">({img.extension || 'DESCONHECIDO'})</span>
                                </div>
                            ) : (
                                <img src={img.url} className="object-cover w-full h-full" alt={img.name} />
                            )}
                        </div>

                        {/* Metadados e Botão */}
                        <div className="p-5 flex-1 flex flex-col justify-between">
                            <div>
                                <h3 className="font-bold text-gray-900 dark:text-white truncate" title={img.name}>{img.name}</h3>
                                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                                    ID: P-1001 | Data: 14/05/2024 | Status: Desconhecido
                                </p>
                            </div>
                            
                            <button 
                                onClick={() => navigate(`/viewer?url=${encodeURIComponent(img.url)}`)}
                                className="mt-5 w-full bg-blue-800 hover:bg-blue-900 dark:bg-blue-600 dark:hover:bg-blue-700 text-white py-2 rounded-full text-sm font-medium transition-colors shadow-sm"
                            >
                                Abrir no Visualizador
                            </button>
                        </div>
                    </div>
                )})}
            </div>
        </div>
    );
}
