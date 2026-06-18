"use client";
import { useState, useRef } from "react";
import { Rnd } from "react-rnd";
import { BlockData, useFichaStore } from "../../store/useFichaStore";
import ContextMenu from "./ContextMenu";

export default function BaseBlock({ block, children }: { block: BlockData, children: React.ReactNode }) {
  const { 
    updateBlockPosition, 
    updateBlockSize, 
    updateBlockSettings, 
    selectedBlockIds, 
    setSelectedBlockIds, 
    toggleBlockSelection,
    moveBlocks 
  } = useFichaStore();
  
  const [menuPos, setMenuPos] = useState<{ x: number, y: number } | null>(null);
  const lastPos = useRef({ x: block.x, y: block.y });

  const isSelected = selectedBlockIds.includes(block.id);
  const handleClassName = block.showHeader ? `drag-handle-${block.id}` : `block-body-${block.id}`;

  const handleContextMenu = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!isSelected) {
      setSelectedBlockIds([block.id]);
    }
    setMenuPos({ x: e.clientX, y: e.clientY });
  };

  const handlePointerDown = (e: React.PointerEvent) => {
    e.stopPropagation();
    if (e.shiftKey) {
      toggleBlockSelection(block.id);
    } else {
      if (!isSelected) {
        setSelectedBlockIds([block.id]);
      }
    }
  };

  return (
    <>
      <Rnd
        size={{ width: block.w, height: block.h }}
        position={{ x: block.x, y: block.y }}
        disableDragging={block.locked}
        enableResizing={!block.locked}
        
        onDragStart={() => {
          // Salva a posição inicial antes do movimento
          lastPos.current = { x: block.x, y: block.y };
        }}
        
        onDrag={(e, d) => {
          // Se for uma seleção múltipla, move os amigos junto
          if (selectedBlockIds.length > 1 && isSelected) {
            const dx = d.x - lastPos.current.x;
            const dy = d.y - lastPos.current.y;
            
            const outrosIds = selectedBlockIds.filter(id => id !== block.id);
            moveBlocks(outrosIds, dx, dy);
            
            lastPos.current = { x: d.x, y: d.y };
          }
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
        cancel="input,textarea,button,select,.nodrag"
        className="z-10 select-none"
      >
        <div 
          onContextMenu={handleContextMenu}
          onPointerDown={handlePointerDown}
          className={`
            w-full h-full flex flex-col rounded-lg overflow-hidden transition-all select-none
            ${block.invisible ? 'bg-transparent border-transparent' : 'bg-neutral-800 border-neutral-600'}
            ${isSelected ? 'ring-2 ring-blue-500 border-dashed border-blue-500! shadow-[0_0_15px_rgba(59,130,246,0.3)]' : 'border-solid border-2 shadow-xl'}
            ${block.locked || block.invisible ? 'shadow-none' : ''}
            ${!block.showHeader ? handleClassName : ''} 
          `}
        >
          {/* Header */}
          {(block.showHeader && (!block.invisible || isSelected)) && (
            <div className={`${handleClassName} bg-neutral-700 h-7 w-full cursor-move flex items-center px-2 shrink-0 border-b border-neutral-600`}>
              <input 
                value={block.headerName}
                onPointerDown={(e) => e.stopPropagation()} 
                onChange={(e) => updateBlockSettings(block.id, { headerName: e.target.value })}
                // select-text adicionado para permitir que o usuário digite/selecione normalmente dentro do input
                className="bg-transparent text-[10px] text-white uppercase font-black outline-none w-full select-text"
              />
            </div>
          )}
          
          <div className="flex-1 w-full relative min-h-0">
            {children}
          </div>
        </div>
      </Rnd>

      {menuPos && (
        <ContextMenu x={menuPos.x} y={menuPos.y} block={block} onClose={() => setMenuPos(null)} />
      )}
    </>
  );
}