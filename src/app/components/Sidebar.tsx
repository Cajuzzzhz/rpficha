"use client";
import { useFichaStore, BlockType } from "../../store/useFichaStore";
import { Box, Image as ImageIcon, Activity, Plus, LucideIcon, Type } from "lucide-react";

export default function Sidebar() {
  const addBlock = useFichaStore((state) => state.addBlock);

  const tools: { type: BlockType; icon: LucideIcon; label: string }[] = [
    { type: 'container', icon: Box, label: 'Container (Agrupador)' },
    { type: 'celula', icon: Type, label: 'Célula (Texto/Número)' },
    { type: 'imagem', icon: ImageIcon, label: 'Imagem' },
    { type: 'barra', icon: Activity, label: 'Barra de Status' },
  ];

  return (
    <aside className="fixed left-0 top-0 h-screen w-14 bg-neutral-950 border-r border-neutral-800 flex flex-col items-center py-4 gap-4 z-[100]">
      <div className="text-blue-500 mb-4">
        <Plus size={28} strokeWidth={3} />
      </div>
      
      {tools.map((tool) => (
        <button
          key={tool.type}
          onClick={() => addBlock(tool.type)}
          className="p-3 text-neutral-400 hover:text-white hover:bg-neutral-800 rounded-xl transition-all group relative"
        >
          <tool.icon size={20} />
          <span className="absolute left-16 bg-neutral-800 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 pointer-events-none whitespace-nowrap border border-neutral-700 shadow-xl">
            {tool.label}
          </span>
        </button>
      ))}
    </aside>
  );
}