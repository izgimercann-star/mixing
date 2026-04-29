import { motion, AnimatePresence } from 'motion/react';
import * as Icons from 'lucide-react';
import { AudioElement } from '../types';

interface Props {
  element: AudioElement | null;
  onClose: () => void;
}

export default function AudioElementDetail({ element, onClose }: Props) {
  if (!element) return null;

  const Icon = (Icons as any)[element.icon];

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-4 backdrop-blur-sm bg-black/60"
        onClick={onClose}
      >
        <motion.div
          layoutId={element.id}
          className="bg-[#1a1b1e] border border-[#2A2B2F] w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl shadow-2xl"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="sticky top-0 z-10 bg-[#1a1b1e]/80 backdrop-blur-md border-b border-[#2A2B2F] p-6 flex justify-between items-center">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-lg bg-orange-500/10 flex items-center justify-center text-orange-500">
                {Icon && <Icon size={24} />}
              </div>
              <h2 className="text-2xl font-bold text-white">{element.title}</h2>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-white/10 rounded-full transition-colors text-gray-400"
            >
              <Icons.X size={24} />
            </button>
          </div>

          <div className="p-8 space-y-8">
            {/* Description and Video */}
            <div className="flex flex-col lg:flex-row gap-8">
              <section className="flex-1">
                <h4 className="text-sm font-mono uppercase tracking-widest text-orange-500 mb-2">Nedir?</h4>
                <p className="text-gray-300 text-lg leading-relaxed">
                  {element.longDesc}
                </p>
              </section>
              
              <section className="lg:w-[400px] shrink-0">
                <h4 className="text-sm font-mono uppercase tracking-widest text-orange-500 mb-2">Video Rehber</h4>
                <div className="aspect-video rounded-xl overflow-hidden border border-[#2A2B2F] bg-black">
                  <iframe
                    width="100%"
                    height="100%"
                    src={`https://www.youtube.com/embed/${element.youtubeId}`}
                    title="YouTube video player"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                  />
                </div>
              </section>
            </div>

            {/* How to use */}
            <div className="grid md:grid-cols-2 gap-8">
              <section className="bg-black/20 p-6 rounded-xl border border-[#2A2B2F]">
                <h4 className="flex items-center gap-2 text-sm font-mono uppercase tracking-widest text-orange-500 mb-4">
                  <Icons.Zap size={16} /> Nasıl Kullanılır?
                </h4>
                <ul className="space-y-3">
                  {element.howToUse.map((item, i) => (
                    <li key={i} className="flex gap-3 text-gray-300 text-sm">
                      <span className="text-orange-500 font-mono">{i + 1}.</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </section>

              <section className="bg-black/20 p-6 rounded-xl border border-[#2A2B2F]">
                <h4 className="flex items-center gap-2 text-sm font-mono uppercase tracking-widest text-cyan-500 mb-4">
                  <Icons.Lightbulb size={16} /> Profesyonel İpuçları
                </h4>
                <ul className="space-y-3">
                  {element.tips.map((item, i) => (
                    <li key={i} className="flex gap-3 text-gray-300 text-sm italic">
                      <Icons.CheckCircle2 size={16} className="text-cyan-500 shrink-0 mt-0.5" />
                      {item}
                    </li>
                  ))}
                </ul>
              </section>
            </div>

            {/* Recommendations */}
            <section>
              <h4 className="text-sm font-mono uppercase tracking-widest text-orange-500 mb-4">Plugin Önerileri</h4>
              <div className="grid sm:grid-cols-3 gap-4">
                {element.recommendations.map((plugin, i) => (
                  <div key={i} className="bg-[#151619] border border-[#2A2B2F] p-4 rounded-xl group hover:border-orange-500/30 transition-colors">
                    <div className="flex justify-between items-start mb-2">
                      <span className="text-white font-bold">{plugin.name}</span>
                      <span className={`text-[10px] px-2 py-0.5 rounded uppercase font-mono ${plugin.isFree ? 'bg-green-500/20 text-green-500' : 'bg-orange-500/20 text-orange-500'}`}>
                        {plugin.isFree ? 'Ücretsiz' : 'Ücretli'}
                      </span>
                    </div>
                    <div className="text-[12px] text-gray-500 mb-3 font-mono">{plugin.brand}</div>
                    <p className="text-xs text-gray-400 group-hover:text-gray-300 transition-colors">
                      {plugin.description}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
