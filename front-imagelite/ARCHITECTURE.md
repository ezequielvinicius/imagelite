# Arquitetura do Projeto ImageLite

Este documento explica a estrutura do projeto e como os arquivos se relacionam entre si.

---

## 📊 Diagrama de Arquitetura

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                              BROWSER                                         │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                              │
│  ┌──────────────────────────────────────────────────────────────────────┐   │
│  │                         main.tsx                                      │   │
│  │  (Ponto de entrada - inicializa React, QueryClient e Cornerstone)    │   │
│  └──────────────────────────────────────────────────────────────────────┘   │
│                                    │                                         │
│                                    ▼                                         │
│  ┌──────────────────────────────────────────────────────────────────────┐   │
│  │                          App.tsx                                      │   │
│  │  (Componente raiz - gerencia ImageUploader e ImageGallery)           │   │
│  └──────────────────────────────────────────────────────────────────────┘   │
│                                    │                                         │
│              ┌─────────────────────┴─────────────────────┐                  │
│              ▼                                           ▼                  │
│  ┌─────────────────────────────┐         ┌─────────────────────────────┐   │
│  │    ImageUploader.tsx        │         │     ImageGallery.tsx        │   │
│  │  (Upload de arquivos        │         │  (Lista de imagens          │   │
│  │   DICOM/JPEG/PNG)           │         │   com visualização)         │   │
│  └─────────────────────────────┘         └─────────────────────────────┘   │
│              │                                           │                  │
│              │                                           │                  │
│              ▼                                           ▼                  │
│  ┌─────────────────────────────┐         ┌─────────────────────────────┐   │
│  │   useImageUpload.ts         │         │     useImages.ts            │   │
│  │  (Hook - Mutation)          │         │  (Hook - Query)             │   │
│  └─────────────────────────────┘         └─────────────────────────────┘   │
│              │                                           │                  │
│              └─────────────────────┬─────────────────────┘                  │
│                                    ▼                                         │
│  ┌──────────────────────────────────────────────────────────────────────┐   │
│  │                      imageService.ts                                 │   │
│  │  (Serviço - chamadas HTTP para API)                                  │   │
│  └──────────────────────────────────────────────────────────────────────┘   │
│                                    │                                         │
│                                    ▼                                         │
│  ┌──────────────────────────────────────────────────────────────────────┐   │
│  │                       apiClient.ts                                   │   │
│  │  (Cliente Axios - configuração base URL e interceptors)              │   │
│  └──────────────────────────────────────────────────────────────────────┘   │
│                                    │                                         │
│                                    ▼                                         │
│  ┌──────────────────────────────────────────────────────────────────────┐   │
│  │                    BACKEND (Spring Boot)                             │   │
│  │                    http://localhost:8080/v1                          │   │
│  └──────────────────────────────────────────────────────────────────────┘   │
│                                                                              │
└─────────────────────────────────────────────────────────────────────────────┘

                    COMPONENTES DE VISUALIZAÇÃO DICOM
                    ┌─────────────────────────────┐
                    │     DicomViewer.tsx         │
                    │  (Usa Cornerstone.js para   │
                    │   renderizar imagens DICOM) │
                    └─────────────────────────────┘
                                    │
                                    ▼
                    ┌─────────────────────────────┐
                    │   cornerstoneInit.ts        │
                    │  (Inicializa o motor médico)│
                    └─────────────────────────────┘
```

---

## 📁 Estrutura de Arquivos

```
src/
├── main.tsx                    # Ponto de entrada da aplicação
├── App.tsx                     # Componente raiz
├── index.css                   # Estilos globais (Tailwind)
│
├── api/                        # Camada de comunicação com backend
│   ├── apiClient.ts            # Cliente HTTP (Axios) - baseURL, interceptors
│   └── imageService.ts         # Métodos: uploadImage, getImages
│
├── components/                 # Componentes React (UI)
│   ├── ImageUploader.tsx       # Formulário de upload com drag-and-drop
│   ├── ImageGallery.tsx        # Galeria de imagens + modal de visualização
│   └── DicomViewer.tsx         # Visualizador de imagens médicas (DICOM)
│
├── hooks/                      # Custom Hooks (lógica de estado)
│   ├── useImageUpload.ts       # Mutation para upload de imagens
│   └── useImages.ts            # Query para buscar lista de imagens
│
├── types/                      # Definições de tipos TypeScript
│   ├── image.ts                # Interfaces: ImageDTO, ImageUploadPayload
│   └── cornerstone.d.ts        # Tipos para biblioteca Cornerstone
│
└── utils/                      # Utilitários
    └── cornerstoneInit.ts      # Inicialização do motor médico
```

---

## 🔗 Fluxo de Dados

### 1. Upload de Imagem
```
ImageUploader.tsx
    │
    ├── usa useImageUpload (hook mutation)
    │         │
    │         └── usa ImageService.uploadImage()
    │                   │
    │                   └── usa apiClient.post()
    │                             │
    ▼                             ▼
User seleciona arquivo ──────────► Backend (Spring Boot)
```

### 2. Listagem de Imagens
```
ImageGallery.tsx
    │
    ├── usa useImages (hook query)
    │         │
    │         └── usa ImageService.getImages()
    │                   │
    │                   └── usa apiClient.get()
    │                             │
    ▼                             ▼
Carrega imagens ◄──────────────── Backend
```

### 3. Visualização DICOM
```
ImageGallery (modal)
    │
    ├── Se extensão for DICOM ──► DicomViewer.tsx
    │                                   │
    │                                   ├── usa cornerstone.enable()
    │                                   ├── usa cornerstone.loadImage()
    │                                   └── usa cornerstone.displayImage()
    │
    └── Se extensão for PNG/JPEG ──► <img> (nativo)
```

---

## 📦 Principais Dependências

| Pacote | Função |
|--------|--------|
| **React 19** | Biblioteca de UI |
| **Vite** | Build tool e servidor de desenvolvimento |
| **TypeScript** | Tipagem estática |
| **Tailwind CSS** | Framework de estilos |
| **@tanstack/react-query** | Gerenciamento de estado async (cache) |
| **Axios** | Cliente HTTP |
| **cornerstone-core** | Motor de renderização DICOM |
| **dicom-parser** | Parser de arquivos DICOM |
| **cornerstone-wado-image-loader** | Loader de imagens DICOM via HTTP |
| **react-dropzone** | Componente de drag-and-drop |
| **lucide-react** | Ícones |

---

## 🔧 Configurações Importantes

### API Backend
- **URL Base**: `http://localhost:8080/v1`
- **Arquivo de configuração**: [`src/api/apiClient.ts`](src/api/apiClient.ts)

### Cornerstone (Visualização DICOM)
- **Inicialização**: [`src/utils/cornerstoneInit.ts`](src/utils/cornerstoneInit.ts)
- **Configuração**: Web Workers desabilitados (para compatibilidade com Vite)

### React Query
- **Cache**: 5 minutos (`staleTime`)
- **Retry**: 1 tentativa em caso de falha

---

## 🚀 Como os Arquivos se Conectam

1. **`main.tsx`** inicializa toda a aplicação:
   - Chama `initCornerstone()` para preparar o motor médico
   - Cria o `QueryClient` para cache de requisições
   - Renderiza o componente `App`

2. **`App.tsx`** é o componente raiz:
   - Renderiza `ImageUploader` e `ImageGallery`
   - Não possui estado próprio (stateless)

3. **`ImageUploader.tsx`** gerencia upload:
   - Usa `react-dropzone` para drag-and-drop
   - Usa hook `useImageUpload` para mutation
   - Envia arquivo via `ImageService`

4. **`ImageGallery.tsx`** exibe imagens:
   - Usa hook `useImages` para buscar dados
   - Abre modal com `DicomViewer` para DICOM ou `<img>` para PNG/JPEG

5. **`DicomViewer.tsx`** visualiza DICOM:
   - Usa `cornerstone-core` para renderização
   - Recebe URL da imagem como prop

6. **Hooks (`useImages`, `useImageUpload`)**:
   - Abstraem a lógica de requisições
   - Usam React Query para cache e sincronização

7. **Camada API**:
   - `apiClient`: configuração centralizada do Axios
   - `imageService`: métodos de comunicação com backend
   - `types`: contratos TypeScript com o backend