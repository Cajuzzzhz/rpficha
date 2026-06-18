"use client";
import { BlockData, useFichaStore } from "../../../store/useFichaStore";
import { GripVertical } from "lucide-react"; // Ícone de arrasto

export default function CellBlock({ block }: { block: BlockData }) {
  const { updateBlockContent } = useFichaStore();

  const isNumeric = !isNaN(Number(block.content)) && block.content.trim() !== "";
  
  // Classe da alça que definimos no BaseBlock
  const handleClass = block.showHeader ? `drag-handle-${block.id}` : `block-body-${block.id}`;

  return (
    <div className="w-full h-full relative group flex flex-col min-h-0">
      
      {/* 
        ZONA DE ARRASTO (Grip Icon): 
        Aparece apenas no hover e quando o cabeçalho está escondido.
      */}
      {!block.showHeader && (
        <div className={`${handleClass} absolute left-1 top-1 opacity-0 group-hover:opacity-100 transition-opacity cursor-move z-20 text-neutral-600 hover:text-neutral-400`}>
          <GripVertical size={14} />
        </div>
      )}

      {/* 
        O CONTAINER DA CÉLULA:
        Adicionamos um padding (p-3) para que as bordas do bloco 
        sejam fáceis de clicar e arrastar.
      */}
      <div className={`flex-1 flex flex-col p-3 ${!block.showHeader ? handleClass : ''}`}>
        <textarea
          value={block.content}
          onChange={(e) => updateBlockContent(block.id, e.target.value)}
          spellCheck={false}
          onPointerDown={(e) => e.stopPropagation()} // Permite interagir com o texto
          className={`
            w-full h-full bg-transparent text-white resize-none outline-none transition-all custom-scrollbar select-text
            ${isNumeric ? 'text-center text-4xl font-black flex items-center justify-center' : 'text-left text-sm font-medium'}
            nodrag // Classe que avisa o RND para não arrastar por aqui
          `}
          placeholder="..."
        />
      </div>
    </div>
  );
}