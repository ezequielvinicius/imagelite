import * as cornerstone from 'cornerstone-core';
import * as dicomParser from 'dicom-parser';
import * as cornerstoneWADOImageLoader from 'cornerstone-wado-image-loader';
import * as cornerstoneMath from 'cornerstone-math';
import * as cornerstoneTools from 'cornerstone-tools';
import Hammer from 'hammerjs';

export const initCornerstone = () => {
    // 1. Conecta as dependências globais (Obrigatório para o cornerstone-tools funcionar)
    cornerstoneTools.external.cornerstone = cornerstone;
    cornerstoneTools.external.Hammer = Hammer;
    cornerstoneTools.external.cornerstoneMath = cornerstoneMath;

    // 2. Conecta o decodificador de imagem
    cornerstoneWADOImageLoader.external.cornerstone = cornerstone;
    cornerstoneWADOImageLoader.external.dicomParser = dicomParser;

    // 3. Configurações de performance
    cornerstoneWADOImageLoader.configure({
        useWebWorkers: false,
    });

    // 4. INICIALIZA AS FERRAMENTAS CLÍNICAS
    cornerstoneTools.init();

    console.log("PACS: Cornerstone Core + Tools Inicializados.");
};
