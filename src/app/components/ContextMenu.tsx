"use client";
import { useRef, useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { BlockData, useFichaStore, BlockType } from "../../store/useFichaStore";
import { Lock, Unlock, Layout, Trash2, CornerDownRight, Ghost, Link as LinkIcon, Image as ImageIcon, Eraser, Upload, Palette, Crosshair } from "lucide-react";

interface ContextMenuProps {
  x: number;
  y: number;
  block: BlockData;
  onClose: () => void;
}

export default function ContextMenu({ x, y, block, onClose }: ContextMenuProps) {
  const { updateBlockSettings, removeBlock, addBlock, blocks } = useFichaStore();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ top: y, left: x, opacity: 0 });

  const availableSources = blocks.filter(b => b.type === 'celula' && b.id !== block.id);

  useEffect(() => {
    if (menuRef.current) {
      const menuWidth = menuRef.current.offsetWidth;
      const menuHeight = menuRef.current.offsetHeight;
      const screenWidth = window.innerWidth;
      const screenHeight = window.innerHeight;
      let finalX = x;
      let finalY = y;
      if (x + menuWidth > screenWidth) finalX = x - menuWidth;
      if (y + menuHeight > screenHeight) finalY = y - menuHeight;
      setPos({ top: Math.max(10, finalY), left: Math.max(10, finalX), opacity: 1 });
    }
  }, [x, y]);

  const setBarColor = (threshold: 'low' | 'mid' | 'high') => {
    const color = window.prompt("Cor (Hex, RGB ou Nome):");
    if (color) {
      const key = threshold === 'low' ? 'barColorLow' : threshold === 'mid' ? 'barColorMid' : 'barColorHigh';
      updateBlockSettings(block.id, { [key]: color });
    }
    onClose();
  };

  const setBarGif = () => {
    const url = window.prompt("URL do GIF ou Imagem para o preenchimento da barra:");
    if (url) updateBlockSettings(block.id, { barFillImage: url });
    onClose();
  };

  const menu = (
    <>
      <div className="fixed inset-0 z-[9998]" onClick={onClose} onContextMenu={(e) => { e.preventDefault(); onClose(); }} />
      <div 
        ref={menuRef}
        className="fixed z-[9999] bg-neutral-900 border border-neutral-700 rounded-lg shadow-2xl py-2 w-56 text-sm flex flex-col"
        style={{ top: pos.top, left: pos.left, opacity: pos.opacity }}
      >
        {/* OPÇÕES GERAIS */}
        <button onClick={() => { updateBlockSettings(block.id, { locked: !block.locked }); onClose(); }} className="w-full px-4 py-2 hover:bg-neutral-800 flex items-center gap-2 text-neutral-300">
          {block.locked ? <Unlock size={14} /> : <Lock size={14} />} {block.locked ? "Desbloquear" : "Bloquear Bloco"}
        </button>
        <button onClick={() => { updateBlockSettings(block.id, { showHeader: !block.showHeader }); onClose(); }} className="w-full px-4 py-2 hover:bg-neutral-800 flex items-center gap-2 text-neutral-300">
          <Layout size={14} /> {block.showHeader ? "Esconder Título" : "Mostrar Título"}
        </button>
        <button onClick={() => { updateBlockSettings(block.id, { invisible: !block.invisible }); onClose(); }} className="w-full px-4 py-2 hover:bg-neutral-800 flex items-center gap-2 text-neutral-300">
          <Ghost size={14} className={block.invisible ? "text-blue-400" : ""} /> {block.invisible ? "Caixa Invisível" : "Deixar Invisível"}
        </button>

        {/* OPÇÕES DA BARRA */}
        {block.type === 'barra' && (
          <div className="border-t border-neutral-800 mt-2 pt-2 bg-black/20">
            <div className="px-4 py-1 text-[10px] font-bold text-neutral-500 uppercase tracking-widest">Configuração</div>
            <div className="px-4 py-1.5 flex flex-col gap-1">
               <label className="text-[10px] text-neutral-500 italic">Valor Atual:</label>
               <select className="w-full bg-neutral-800 text-[11px] p-1 rounded border border-neutral-700" value={block.barCurrentId || ""} onChange={(e) => updateBlockSettings(block.id, { barCurrentId: e.target.value })}>
                 <option value="">Valor Próprio</option>
                 {availableSources.map(s => <option key={s.id} value={s.id}>{s.headerName || 'Célula sem nome'}</option>)}
               </select>
            </div>
            <div className="px-4 py-1.5 flex flex-col gap-1">
               <label className="text-[10px] text-neutral-500 italic">Valor Máximo:</label>
               <select className="w-full bg-neutral-800 text-[11px] p-1 rounded border border-neutral-700" value={block.barMaxId || ""} onChange={(e) => updateBlockSettings(block.id, { barMaxId: e.target.value })}>
                 <option value="">Fixo (100)</option>
                 {availableSources.map(s => <option key={s.id} value={s.id}>{s.headerName || 'Célula sem nome'}</option>)}
               </select>
            </div>
            
            <div className="grid grid-cols-3 gap-1 px-4 py-2">
              <button title="Cor < 25%" onClick={() => setBarColor('low')} className="p-2 bg-red-900/30 hover:bg-red-900/60 rounded flex justify-center"><Palette size={14} className="text-red-500"/></button>
              <button title="Cor < 50%" onClick={() => setBarColor('mid')} className="p-2 bg-yellow-900/30 hover:bg-yellow-900/60 rounded flex justify-center"><Palette size={14} className="text-yellow-500"/></button>
              <button title="Cor > 75%" onClick={() => setBarColor('high')} className="p-2 bg-green-900/30 hover:bg-green-900/60 rounded flex justify-center"><Palette size={14} className="text-green-500"/></button>
            </div>

            <button onClick={setBarGif} className="w-full px-4 py-2 hover:bg-neutral-800 flex items-center gap-2 text-neutral-300">
               <ImageIcon size={14} className="text-purple-400"/> {block.barFillImage ? "Trocar GIF/Imagem" : "Usar GIF/Imagem"}
            </button>
            {block.barFillImage && (
              <button onClick={() => { updateBlockSettings(block.id, { barFillImage: '' }); onClose(); }} className="w-full px-4 py-2 hover:bg-neutral-800 flex items-center gap-2 text-amber-500">
                <Eraser size={14} /> Remover GIF (Voltar Cor)
              </button>
            )}
          </div>
        )}

        {/* OPÇÕES DO CONTAINER (ADICIONAR FILHO) */}
        {block.type === 'container' && (
          <div className="border-t border-neutral-800 my-1 pt-1">
            <div className="px-4 py-1 text-[10px] font-bold text-neutral-500 uppercase">Adicionar Filho</div>
            {(['celula', 'imagem', 'barra'] as BlockType[]).map((t) => (
              <button key={t} onClick={() => { addBlock(t, block.id); onClose(); }} className="w-full px-4 py-1.5 hover:bg-blue-900/30 flex items-center gap-2 text-neutral-400 pl-6 capitalize">
                <CornerDownRight size={12} /> {t}
              </button>
            ))}
          </div>
        )}

        <button onClick={() => { removeBlock(block.id); onClose(); }} className="w-full px-4 py-2 hover:bg-red-900/40 flex items-center gap-2 text-red-400 border-t border-neutral-800 mt-1">
          <Trash2 size={14} /> Deletar Bloco
        </button>
      </div>
    </>
  );

  return createPortal(menu, document.body);
}