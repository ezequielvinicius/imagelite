# ImageLite API - Frontend

Interface web para visualização e upload de imagens médicas DICOM, desenvolvida com React, TypeScript e Vite.

## 🚀 Como Abrir o Projeto em Qualquer Lugar

### Pré-requisitos

- **Node.js** (versão 18 ou superior)
- **npm** ou **yarn**

### Passos para Configuração

1. **Clone o repositório**
   ```bash
   git clone <url-do-repositorio>
   cd front-imagelite
   ```

2. **Instale as dependências**
   ```bash
   npm install
   ```

3. **Inicie o servidor de desenvolvimento**
   ```bash
   npm run dev
   ```

4. **Acesse a aplicação**
   Abra seu navegador e vá para: `http://localhost:5173`

---

## 📋 Comandos Disponíveis

| Comando | Descrição |
|---------|-----------|
| `npm run dev` | Inicia o servidor de desenvolvimento com HMR |
| `npm run build` | Compila o projeto para produção |
| `npm run preview` | Pré-visualiza a versão de produção |
| `npm run lint` | Executa o linter ESLint |

---

## 🛠️ Tecnologias Utilizadas

- **React** 19 - Biblioteca de interfaces
- **TypeScript** - Tipagem estática
- **Vite** - Build tool rápido
- **Tailwind CSS** - Estilização
- **Cornerstone.js** - Visualização de imagens DICOM
- **React Query** - Gerenciamento de estado异步
- **Axios** - Cliente HTTP

---

## 📁 Estrutura do Projeto

```
src/
├── api/           # Configuração da API
├── components/    # Componentes React
├── hooks/         # Custom hooks
├── types/         # Definições de tipos
└── utils/         # Utilitários
```

---

## 🔧 Configuração da API

O projeto se conecta a uma API backend. Para alterar a URL da API, edite o arquivo [`src/api/apiClient.ts`](src/api/apiClient.ts).

---

## 📄 Licença

MIT
