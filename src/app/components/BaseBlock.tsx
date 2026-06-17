"use client";
import { useState } from "react";
import { Rnd } from "react-rnd";
import { BlockData, useFichaStore } from "../../store/useFichaStore";
import ContextMenu from "./ContextMenu";

export default function BaseBlock({ block, children }: { block: BlockData, children: React.ReactNode }) {
  const { updateBlockPosition, updateBlockSize, updateBlockSettings } = useFichaStore();
  const [menuPos, setMenuPos] = useState<{ x: number, y: number } | null>(null);

  const handleContextMenu = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setMenuPos({ x: e.clientX, y: e.clientY });
  };

  // Classe da alça (sem ponto para o RND, com template string para o HTML)
  const handleClassName = block.showHeader ? `drag-handle-${block.id}` : `block-body-${block.id}`;

  return (
    <>
      <Rnd
        size={{ width: block.w, height: block.h }}
        position={{ x: block.x, y: block.y }}
        disableDragging={block.locked}
        enableResizing={!block.locked}
        onDragStart={(e) => {
          // INTERROMPE a propagação para que o container pai não receba o evento de drag
          e.stopPropagation();
        }}
        onDragStop={(e, d) => {
          updateBlockPosition(block.id, d.x, d.y);
        }}
        onResizeStop={(e, dir, ref, delta, pos) => {
          updateBlockSize(block.id, parseInt(ref.style.width), parseInt(ref.style.height));
          updateBlockPosition(block.id, pos.x, pos.y);
        }}
        bounds={block.parentId ? `#area-${block.parentId}` : "#canvas"}
        dragHandleClassName={handleClassName}
        className="z-10"
      >
        <div 
          onContextMenu={handleContextMenu}
          // Proteção extra para eventos de clique/ponteiro
          onPointerDown={(e) => e.stopPropagation()}
          className={`
            w-full h-full flex flex-col bg-neutral-800 border-2 rounded-lg overflow-hidden transition-all
            ${block.locked ? 'border-blue-900/50 shadow-none' : 'border-neutral-600 hover:border-neutral-500 shadow-xl'}
            ${!block.showHeader ? handleClassName : ''} 
          `}
        >
          {/* Header (Só aparece se showHeader for true) */}
          {block.showHeader && (
            <div className={`${handleClassName} bg-neutral-700 h-7 w-full cursor-move flex items-center px-2 shrink-0 border-b border-neutral-600`}>
              <input 
                value={block.headerName}
                onPointerDown={(e) => e.stopPropagation()} 
                onChange={(e) => updateBlockSettings(block.id, { headerName: e.target.value })}
                className="bg-transparent text-[10px] text-white uppercase font-black outline-none w-full"
              />
            </div>
          )}
          
          <div className="flex-1 w-full relative min-h-0 bg-neutral-800/50">
            {children}
          </div>
        </div>
      </Rnd>

      {menuPos && (
        <ContextMenu 
          x={menuPos.x} 
          y={menuPos.y} 
          block={block} 
          onClose={() => setMenuPos(null)} 
        />
      )}
    </>
  );
}