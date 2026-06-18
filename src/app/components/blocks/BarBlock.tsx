/* eslint-disable @next/next/no-img-element */
"use client";
import { BlockData, useFichaStore } from "../../../store/useFichaStore";
import { ChevronUp, ChevronDown } from "lucide-react";

export default function BarBlock({ block }: { block: BlockData }) {
  const blocks = useFichaStore((state) => state.blocks);
  const { updateBlockContent } = useFichaStore();

  const blockAtual = blocks.find(b => b.id === block.barCurrentId);
  const valorAtualRaw = blockAtual ? blockAtual.content : block.content;
  const valorAtualNum = parseFloat(valorAtualRaw) || 0;

  const blockMax = blocks.find(b => b.id === block.barMaxId);
  const valorMax = blockMax ? parseFloat(blockMax.content) : 100;

  const porcentagem = Math.min(Math.max((valorAtualNum / valorMax) * 100, 0), 100);

  const adjustValue = (amount: number) => {
    if (block.barCurrentId) return;
    const newValue = valorAtualNum + amount;
    updateBlockContent(block.id, newValue.toString());
  };

  const getBarColor = () => {
    if (block.barFillImage) return 'transparent';
    if (porcentagem < 25) return block.barColorLow || '#ef4444';
    if (porcentagem < 75) return block.barColorMid || '#eab308';
    return block.barColorHigh || '#22c55e';
  };

  return (
    // Adicionamos 'select-none' no container pai, mas vamos liberar o select no input abaixo
    <div className="w-full h-full p-3 flex flex-col justify-center gap-1 bg-black/20 select-none group">
      <div className="flex justify-between items-center mb-1">
        
        <div className="flex items-center gap-1">
          {block.barCurrentId ? (
            <span className="text-xl font-black text-white px-1 tabular-nums">
              {valorAtualRaw || "0"}
            </span>
          ) : (
            <div 
              onPointerDown={(e) => e.stopPropagation()} 
              className="nodrag flex items-center bg-neutral-900/50 rounded-md border border-neutral-700 hover:border-neutral-500 transition-colors px-1 select-text cursor-text"
            >
              <input 
                type="number"
                value={block.content} 
                onChange={(e) => updateBlockContent(block.id, e.target.value)}
                // Re-forçamos o stopPropagation aqui também por segurança
                onPointerDown={(e) => e.stopPropagation()}
                className="bg-transparent text-lg font-black text-white w-14 outline-none px-1 leading-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none select-text cursor-text"
                placeholder="0"
              />
              <div className="flex flex-col border-l border-neutral-700 ml-1 select-none">
                <button 
                  onPointerDown={(e) => e.stopPropagation()} // Botões também não devem arrastar o bloco
                  onClick={() => adjustValue(1)}
                  className="p-0.5 hover:text-blue-400 text-neutral-500 transition-colors"
                >
                  <ChevronUp size={14} />
                </button>
                <button 
                  onPointerDown={(e) => e.stopPropagation()}
                  onClick={() => adjustValue(-1)}
                  className="p-0.5 hover:text-blue-400 text-neutral-500 transition-colors"
                >
                  <ChevronDown size={14} />
                </button>
              </div>
            </div>
          )}
        </div>

        <div className="text-[10px] text-neutral-500 font-bold uppercase tracking-tighter tabular-nums">
          MAX: {valorMax}
        </div>
      </div>
      
      <div className="w-full h-3 bg-neutral-950 rounded-full border border-neutral-800 overflow-hidden relative shadow-inner">
        {block.barFillImage && (
          <div 
            className="absolute inset-0 w-full h-full transition-all duration-700 ease-out"
            style={{ clipPath: `inset(0 ${100 - porcentagem}% 0 0)` }}
          >
            <img src={block.barFillImage} alt="bar" className="w-full h-full object-cover" />
          </div>
        )}
        
        <div 
          className="h-full transition-all duration-700 ease-out"
          style={{ width: `${porcentagem}%`, backgroundColor: getBarColor() }}
        />
      </div>
    </div>
  );
}