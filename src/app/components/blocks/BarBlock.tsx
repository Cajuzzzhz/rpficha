"use client";
import { BlockData, useFichaStore } from "../../../store/useFichaStore";

export default function BarBlock({ block }: { block: BlockData }) {
  const { updateBlockSettings } = useFichaStore();
  
  // Por enquanto vamos usar o content para o atual e uma propriedade extra para o max
  const atual = parseInt(block.content) || 0;
  const max = block.h > 0 ? (parseInt(block.headerName.split('/')[1]) || 100) : 100; 
  // Dica: Usei um truque aqui, vamos salvar o Max no headerName temporariamente ou content secundário
  
  const porcentagem = Math.min(Math.max((atual / max) * 100, 0), 100);

  return (
    <div className="w-full h-full p-2 flex flex-col justify-center gap-1">
      <div className="flex justify-between text-[10px] font-bold text-neutral-400">
        <input 
          type="number" 
          value={atual} 
          onChange={(e) => useFichaStore.getState().updateBlockContent(block.id, e.target.value)}
          className="bg-transparent w-10 outline-none"
        />
        <span>/</span>
        <input 
          type="number" 
          value={max} 
          onChange={(e) => updateBlockSettings(block.id, { headerName: `BARRA/${e.target.value}` })}
          className="bg-transparent w-10 text-right outline-none"
        />
      </div>
      <div className="w-full h-3 bg-neutral-900 rounded-full border border-neutral-700 overflow-hidden">
        <div 
          className="h-full bg-linear-to-r from-red-600 to-red-400 transition-all duration-500"
          style={{ width: `${porcentagem}%` }}
        />
      </div>
    </div>
  );
}