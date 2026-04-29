import { motion } from 'motion/react';
import * as Icons from 'lucide-react';
import { AudioElement } from '../types';

interface Props {
  element: AudioElement;
  onClick: (element: AudioElement) => void;
}

export default function AudioElementCard({ element, onClick }: Props) {
  const Icon = (Icons as any)[element.icon];

  return (
    <motion.div
      layoutId={element.id}
      onClick={() => onClick(element)}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className="bg-[#151619] border border-[#2A2B2F] p-6 rounded-xl cursor-pointer hover:border-orange-500/50 transition-colors group relative overflow-hidden"
    >
      <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
        {Icon && <Icon size={80} />}
      </div>
      
      <div className="flex items-center gap-4 mb-4">
        <div className="w-12 h-12 rounded-lg bg-orange-500/10 flex items-center justify-center text-orange-500">
          {Icon && <Icon size={24} />}
        </div>
        <h3 className="text-xl font-bold text-white">{element.title}</h3>
      </div>
      
      <p className="text-gray-400 text-sm leading-relaxed mb-4">
        {element.shortDesc}
      </p>
      
      <div className="flex items-center text-xs font-mono text-orange-500/70 tracking-wider uppercase">
        Detayları İncele <Icons.ChevronRight size={14} className="ml-1" />
      </div>
    </motion.div>
  );
}
