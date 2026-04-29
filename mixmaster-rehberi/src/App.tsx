import { useState } from 'react';
import { motion } from 'motion/react';
import * as Icons from 'lucide-react';
import { audioElements } from './data/elements';
import { AudioElement } from './types';
import AudioElementCard from './components/AudioElementCard';
import AudioElementDetail from './components/AudioElementDetail';

export default function App() {
  const [selectedElement, setSelectedElement] = useState<AudioElement | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredElements = audioElements.filter(el => 
    el.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    el.shortDesc.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#0a0b0d] text-gray-100 font-sans selection:bg-orange-500/30">
      {/* Background Atmosphere */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-orange-500/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-[10%] right-[-10%] w-[30%] h-[30%] bg-cyan-500/5 rounded-full blur-[100px]" />
      </div>

      {/* Navigation */}
      <nav className="sticky top-0 z-40 bg-[#0a0b0d]/80 backdrop-blur-md border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-orange-500 rounded-xl flex items-center justify-center">
              <Icons.Music className="text-black" size={24} />
            </div>
            <span className="text-xl font-black tracking-tighter uppercase italic">MixMaster</span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-mono tracking-widest uppercase text-gray-400">
            <a href="#" className="hover:text-orange-500 transition-colors">Rehber</a>
            <a href="#" className="hover:text-orange-500 transition-colors">Eklentiler</a>
            <a href="#" className="hover:text-orange-500 transition-colors">Topluluk</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="max-w-7xl mx-auto px-6 pt-20 pb-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-3xl"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-500 text-xs font-mono uppercase tracking-widest mb-6">
            <Icons.Sparkles size={14} /> Yeni Başlayanlar İçin
          </div>
          <h1 className="text-5xl md:text-7xl font-black tracking-tighter mb-6 leading-[0.9]">
            MÜKEMMEL MIX <br />
            <span className="text-orange-500 italic">BURADA BAŞLAR.</span>
          </h1>
          <p className="text-gray-400 text-lg md:text-xl leading-relaxed mb-8 max-w-2xl">
            Mix ve mastering dünyasına hoş geldin. Ses mühendisliğinin temel taşlarını öğren, 
            profesyonel ekipmanları tanı ve müziğini bir üst seviyeye taşı.
          </p>

          {/* Search Bar */}
          <div className="relative max-w-md group">
            <Icons.Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-orange-500 transition-colors" size={20} />
            <input
              type="text"
              placeholder="Bir araç ara... (EQ, Reverb vb.)"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[#151619] border border-[#2A2B2F] rounded-xl py-4 pl-12 pr-4 focus:outline-none focus:border-orange-500/50 transition-all font-mono text-sm"
            />
          </div>
        </motion.div>
      </header>

      {/* Grid Section */}
      <main className="max-w-7xl mx-auto px-6 pb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredElements.map((element, index) => (
            <motion.div
              key={element.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <AudioElementCard 
                element={element} 
                onClick={setSelectedElement}
              />
            </motion.div>
          ))}
        </div>

        {filteredElements.length === 0 && (
          <div className="text-center py-20">
            <Icons.SearchX size={48} className="mx-auto text-gray-600 mb-4" />
            <p className="text-gray-500 font-mono">Aradığın aracı bulamadık. Lütfen başka bir terim dene.</p>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-white/5 py-12">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-gray-500 text-sm font-mono">
            © 2026 MixMaster Academy. Müzik Tutkusuyla Tasarlandı.
          </div>
          <div className="flex gap-6">
            <button className="text-gray-400 hover:text-white transition-colors"><Icons.Instagram size={20} /></button>
            <button className="text-gray-400 hover:text-white transition-colors"><Icons.Youtube size={20} /></button>
            <button className="text-gray-400 hover:text-white transition-colors"><Icons.Twitter size={20} /></button>
          </div>
        </div>
      </footer>

      {/* Detail View Overlay */}
      <AudioElementDetail 
        element={selectedElement} 
        onClose={() => setSelectedElement(null)} 
      />
    </div>
  );
}
