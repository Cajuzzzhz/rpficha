"use client";
import { createPortal } from "react-dom"; // Importe o Portal
import { BlockData, useFichaStore, BlockType } from "../../store/useFichaStore";
import { Lock, Unlock, Layout, Trash2, CornerDownRight } from "lucide-react";

interface ContextMenuProps {
  x: number;
  y: number;
  block: BlockData;
  onClose: () => void;
}

export default function ContextMenu({ x, y, block, onClose }: ContextMenuProps) {
  const { updateBlockSettings, removeBlock, addBlock } = useFichaStore();

  const menu = (
    <>
      <div className="fixed inset-0 z-9998" onClick={onClose} onContextMenu={(e) => { e.preventDefault(); onClose(); }} />
      <div 
        className="fixed z-9999 bg-neutral-900 border border-neutral-700 rounded-lg shadow-2xl py-2 w-48 text-sm"
        style={{ top: y, left: x }}
      >
        <button 
          onClick={() => { updateBlockSettings(block.id, { locked: !block.locked }); onClose(); }}
          className="w-full px-4 py-2 hover:bg-neutral-800 flex items-center gap-2 text-neutral-300"
        >
          {block.locked ? <Unlock size={14} /> : <Lock size={14} />}
          {block.locked ? "Desbloquear" : "Bloquear Bloco"}
        </button>

        <button 
          onClick={() => { updateBlockSettings(block.id, { showHeader: !block.showHeader }); onClose(); }}
          className="w-full px-4 py-2 hover:bg-neutral-800 flex items-center gap-2 text-neutral-300"
        >
          <Layout size={14} />
          {block.showHeader ? "Esconder Título" : "Mostrar Título"}
        </button>

        {block.type === 'container' && (
          <div className="border-t border-neutral-800 my-1 pt-1">
            <div className="px-4 py-1 text-[10px] font-bold text-neutral-500 uppercase">Adicionar Filho</div>
            {(['texto', 'numero', 'imagem', 'barra'] as BlockType[]).map((t) => (
              <button
                key={t}
                onClick={() => { addBlock(t, block.id); onClose(); }}
                className="w-full px-4 py-1.5 hover:bg-blue-900/30 flex items-center gap-2 text-neutral-400 pl-6 capitalize"
              >
                <CornerDownRight size={12} /> {t}
              </button>
            ))}
          </div>
        )}

        <button 
          onClick={() => { removeBlock(block.id); onClose(); }}
          className="w-full px-4 py-2 hover:bg-red-900/40 flex items-center gap-2 text-red-400 border-t border-neutral-800 mt-1"
        >
          <Trash2 size={14} /> Deletar
        </button>
      </div>
    </>
  );

  // Teletransporta o menu para o final do <body>
  return createPortal(menu, document.body);
}