import { useState, useEffect } from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import { Activity, Bell, Search, Moon, Sun } from 'lucide-react';
import { ImageUploader } from './components/ImageUploader';
import { ImageGallery } from './components/ImageGallery';
import { DicomViewer } from './components/DicomViewer';

function Home() {
  // Tenta ler o tema salvo antes. Se não tiver, começa no Claro (false)
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem('theme') === 'dark';
  });

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark'); // Salva a preferência
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light'); // Salva a preferência
    }
  }, [darkMode]);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 transition-colors duration-200">
      {/* NAVBAR CORPORATIVA */}
      <header className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          
          {/* Logo e Menus */}
          <div className="flex items-center gap-8">
            <div className="flex items-center gap-2 text-blue-800 dark:text-blue-400 font-bold text-xl">
              <Activity className="w-7 h-7" />
              <span>ImageLite <span className="text-gray-800 dark:text-white">PACS</span></span>
            </div>
            
            <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-gray-500 dark:text-gray-400">
              <Link to="/" className="text-blue-800 dark:text-blue-400 border-b-2 border-blue-800 dark:border-blue-400 py-5">Dashboard</Link>
              <Link to="/" className="hover:text-gray-900 dark:hover:text-white py-5">Patients</Link>
              <Link to="/" className="hover:text-gray-900 dark:hover:text-white py-5">Exams</Link>
              <Link to="/" className="hover:text-gray-900 dark:hover:text-white py-5">Analytics</Link>
            </nav>
          </div>

          {/* Ações da Direita */}
          <div className="flex items-center gap-4">
            <div className="relative hidden md:block">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input 
                type="text" 
                placeholder="Search" 
                className="pl-9 pr-4 py-1.5 bg-gray-100 dark:bg-gray-700 border-transparent rounded-md text-sm focus:bg-white dark:focus:bg-gray-600 focus:ring-2 focus:ring-blue-500 outline-none w-48 dark:text-white"
              />
            </div>
            
            <button onClick={() => setDarkMode(!darkMode)} className="p-2 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-white rounded-full hover:bg-gray-100 dark:hover:bg-gray-700">
              {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
            
            <button className="p-2 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-white relative rounded-full hover:bg-gray-100 dark:hover:bg-gray-700">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1 right-1.5 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>

            <div className="flex items-center gap-2 border-l border-gray-200 dark:border-gray-700 pl-4 ml-2">
              <span className="text-sm font-medium hidden sm:block">Dr. Silva</span>
              <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-800 flex items-center justify-center font-bold text-sm">
                S
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* CONTEÚDO PRINCIPAL (WORKSPACE) */}
      <main className="max-w-7xl mx-auto px-4 py-8 space-y-8">
        <ImageUploader />
        <ImageGallery />
      </main>
    </div>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/viewer" element={<DicomViewer />} />
    </Routes>
  );
}

export default App;
