import { useEffect, useRef, useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import * as cornerstone from 'cornerstone-core';
import * as cornerstoneTools from 'cornerstone-tools';
// 1. Novos ícones para a barra de ferramentas
import { Loader2, ArrowLeft, SunMedium, Ruler, ZoomIn, Move } from 'lucide-react';

export function DicomViewer() {
    const elementRef = useRef<HTMLDivElement>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(false);
    
    // 2. Estado para saber qual botão está "Aceso" (ativo)
    const [activeTool, setActiveTool] = useState('Wwwc'); 

    const [searchParams] = useSearchParams();
    const navigate = useNavigate();
    const imageUrl = searchParams.get('url');

    useEffect(() => {
        const element = elementRef.current;
        if (!element || !imageUrl) return;

        cornerstone.enable(element);
        const imageId = `wadouri:${imageUrl}`;

        cornerstone.loadImage(imageId)
            .then((image: any) => {
                cornerstone.displayImage(element, image);

                // --- REGISTRO DAS FERRAMENTAS ---
                const WwwcTool = cornerstoneTools.WwwcTool;
                const ZoomTool = cornerstoneTools.ZoomTool;
                const PanTool = cornerstoneTools.PanTool;
                const LengthTool = cornerstoneTools.LengthTool; // A Régua

                cornerstoneTools.addTool(WwwcTool);
                cornerstoneTools.addTool(ZoomTool);
                cornerstoneTools.addTool(PanTool);
                cornerstoneTools.addTool(LengthTool);

                // Configuração padrão ao abrir a imagem
                cornerstoneTools.setToolActive('Wwwc', { mouseButtonMask: 1 }); // Esquerdo = Contraste
                cornerstoneTools.setToolActive('Zoom', { mouseButtonMask: 2 }); // Direito = Zoom
                cornerstoneTools.setToolActive('Pan', { mouseButtonMask: 4 });  // Meio = Pan

                setIsLoading(false);
            })
            .catch((err: any) => {
                console.error("Erro ao processar DICOM:", err);
                setError(true);
                setIsLoading(false);
            });

        return () => {
            cornerstone.disable(element);
        };
    }, [imageUrl]);

    // 3. Função que troca a ferramenta do botão esquerdo do mouse
    const handleToolChange = (toolName: string) => {
        cornerstoneTools.setToolActive(toolName, { mouseButtonMask: 1 });
        setActiveTool(toolName);
    };

    if (!imageUrl) {
        return <div className="h-screen bg-black text-white flex items-center justify-center text-xl">Nenhuma imagem selecionada.</div>;
    }

    return (
        <div className="h-screen w-screen bg-black flex flex-col overflow-hidden">
            {/* CABEÇALHO DO MÉDICO COM TOOLBAR */}
            <div className="h-14 bg-gray-900 border-b border-gray-800 flex items-center px-4 justify-between z-20">
                <button 
                    onClick={() => navigate('/')}
                    className="flex items-center text-gray-400 hover:text-white transition-colors gap-2 w-24"
                >
                    <ArrowLeft className="w-5 h-5" />
                    <span className="font-medium text-sm hidden sm:block">Voltar</span>
                </button>

                {/* BARRA DE FERRAMENTAS CENTRAL */}
                <div className="flex items-center gap-1 bg-gray-800 p-1 rounded-lg border border-gray-700">
                    <button 
                        onClick={() => handleToolChange('Wwwc')}
                        className={`p-2 rounded transition-colors flex items-center gap-2 text-sm font-medium ${activeTool === 'Wwwc' ? 'bg-blue-600 text-white shadow' : 'text-gray-400 hover:text-white hover:bg-gray-700'}`}
                        title="Brilho e Contraste"
                    >
                        <SunMedium className="w-4 h-4" /> <span className="hidden md:block">Contraste</span>
                    </button>
                    
                    <button 
                        onClick={() => handleToolChange('Length')}
                        className={`p-2 rounded transition-colors flex items-center gap-2 text-sm font-medium ${activeTool === 'Length' ? 'bg-blue-600 text-white shadow' : 'text-gray-400 hover:text-white hover:bg-gray-700'}`}
                        title="Medir Estruturas"
                    >
                        <Ruler className="w-4 h-4" /> <span className="hidden md:block">Medir</span>
                    </button>

                    <button 
                        onClick={() => handleToolChange('Zoom')}
                        className={`p-2 rounded transition-colors flex items-center gap-2 text-sm font-medium ${activeTool === 'Zoom' ? 'bg-blue-600 text-white shadow' : 'text-gray-400 hover:text-white hover:bg-gray-700'}`}
                        title="Zoom na Imagem"
                    >
                        <ZoomIn className="w-4 h-4" /> <span className="hidden md:block">Zoom</span>
                    </button>

                    <button 
                        onClick={() => handleToolChange('Pan')}
                        className={`p-2 rounded transition-colors flex items-center gap-2 text-sm font-medium ${activeTool === 'Pan' ? 'bg-blue-600 text-white shadow' : 'text-gray-400 hover:text-white hover:bg-gray-700'}`}
                        title="Mover Imagem"
                    >
                        <Move className="w-4 h-4" /> <span className="hidden md:block">Mover</span>
                    </button>
                </div>

                <div className="text-gray-500 text-xs font-mono w-24 text-right hidden sm:block">Diagnostic View</div>
            </div>

            {/* O "Palco" do Cornerstone */}
            <div className="relative flex-1 bg-black">
                {isLoading && (
                    <div className="absolute inset-0 flex flex-col items-center justify-center text-white z-10 bg-black/80">
                        <Loader2 className="w-12 h-12 animate-spin mb-4" />
                        <p className="text-lg text-gray-300">Carregando Matriz DICOM...</p>
                    </div>
                )}
                
                {error && (
                    <div className="absolute inset-0 flex flex-col items-center justify-center text-red-500 z-10 bg-black/90">
                        <p className="text-xl font-medium mb-4">Falha ao carregar a imagem médica.</p>
                        <button onClick={() => navigate('/')} className="px-5 py-2 bg-red-900 text-white rounded hover:bg-red-800 transition-colors">Voltar ao PACS</button>
                    </div>
                )}

                <div ref={elementRef} className="w-full h-full object-contain" onContextMenu={(e) => e.preventDefault()} />
            </div>
        </div>
    );
}
