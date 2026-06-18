"use client";
import { useState, useRef } from "react";
import Link from "next/link";
import { useFichaStore } from "../../store/useFichaStore";
import BlockRenderer from "../components/BlockRenderer";
import Sidebar from "../components/Sidebar";
import { Home, Save, Share2 } from "lucide-react";

export default function FichaPage() {
  const { blocks, setSelectedBlockIds } = useFichaStore();
  const canvasRef = useRef<HTMLElement>(null);

  // Estado para controlar a Caixa de Seleção
  const [selectionBox, setSelectionBox] = useState<{
    isSelecting: boolean;
    startX: number;
    startY: number;
    currentX: number;
    currentY: number;
  } | null>(null);

  // Filtra os blocos da raiz (Não faz sentido a seleção global pegar blocos dentro de containers)
  const rootBlocks = blocks.filter((b) => b.parentId === null);

  // -- FUNÇÕES DA CAIXA DE SELEÇÃO --

  const handlePointerDown = (e: React.PointerEvent<HTMLElement>) => {
    // Ignora se for clique com botão direito (button 2)
    if (e.button !== 0) return;
    
    // Ignora se estiver clicando em um bloco (react-rnd usa a classe react-draggable)
    if ((e.target as HTMLElement).closest('.react-draggable')) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    // Calcula a posição real do clique ignorando o header e a sidebar
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    setSelectionBox({
      isSelecting: true,
      startX: x,
      startY: y,
      currentX: x,
      currentY: y,
    });

    // Limpa a seleção ao começar a desenhar a caixa
    setSelectedBlockIds([]);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (!selectionBox?.isSelecting) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    const currentX = e.clientX - rect.left;
    const currentY = e.clientY - rect.top;

    setSelectionBox((prev) => prev ? { ...prev, currentX, currentY } : null);

    // MATEMÁTICA DE COLISÃO (Seleciona os blocos em tempo real)
    const minX = Math.min(selectionBox.startX, currentX);
    const maxX = Math.max(selectionBox.startX, currentX);
    const minY = Math.min(selectionBox.startY, currentY);
    const maxY = Math.max(selectionBox.startY, currentY);

    const selectedIds = rootBlocks.filter((b) => {
      // Limites do bloco
      const blockMinX = b.x;
      const blockMaxX = b.x + b.w;
      const blockMinY = b.y;
      const blockMaxY = b.y + b.h;

      // Checa se a caixa de seleção e o bloco se cruzam
      const overlaps = minX < blockMaxX && maxX > blockMinX && minY < blockMaxY && maxY > blockMinY;
      return overlaps && !b.locked; // Não seleciona blocos trancados
    }).map((b) => b.id);

    setSelectedBlockIds(selectedIds);
  };

  const handlePointerUp = () => {
    if (selectionBox?.isSelecting) {
      setSelectionBox(null); // Apaga a caixa visual quando solta o mouse
    }
  };

  // Calcula o CSS da caixa visual
  let boxStyle = {};
  if (selectionBox?.isSelecting) {
    boxStyle = {
      left: Math.min(selectionBox.startX, selectionBox.currentX),
      top: Math.min(selectionBox.startY, selectionBox.currentY),
      width: Math.abs(selectionBox.currentX - selectionBox.startX),
      height: Math.abs(selectionBox.currentY - selectionBox.startY),
    };
  }

  return (
    <div className="flex h-screen w-screen bg-neutral-950 text-white overflow-hidden">
      <Sidebar />

      <div className="flex flex-col flex-1 h-full relative ml-14">
        <header className="h-12 w-full bg-neutral-900/80 backdrop-blur-md border-b border-neutral-800 flex items-center justify-between px-4 z-[50] select-none">
          <div className="flex items-center gap-4">
            <Link href="/" className="flex items-center gap-2 text-neutral-400 hover:text-white transition-colors group">
              <div className="p-1.5 rounded-lg bg-neutral-800 group-hover:bg-neutral-700 transition-colors">
                <Home size={18} />
              </div>
              <span className="font-bold text-sm">RPficha</span>
            </Link>
            <div className="h-4 w-px bg-neutral-700 mx-2" />
            <h2 className="text-sm font-medium text-neutral-300 italic">Edição de Ficha</h2>
          </div>

          <div className="flex items-center gap-3">
            <button className="flex items-center gap-2 text-xs bg-neutral-800 hover:bg-neutral-700 px-3 py-1.5 rounded-md border border-neutral-700 transition-all">
              <Share2 size={14} /> Compartilhar
            </button>
            <button className="flex items-center gap-2 text-xs bg-blue-600 hover:bg-blue-500 px-3 py-1.5 rounded-md font-bold transition-all shadow-[0_0_15px_rgba(37,99,235,0.3)]">
              <Save size={14} /> Salvar Ficha
            </button>
          </div>
        </header>

        <main 
          id="canvas"
          ref={canvasRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          // Garante que o evento termine se o mouse sair da tela
          onPointerLeave={handlePointerUp} 
          className="flex-1 relative overflow-hidden bg-neutral-950 select-none cursor-crosshair touch-none"
        >
          {/* Caixa de Seleção Visual (O retângulo azul) */}
          {selectionBox?.isSelecting && (
            <div 
              className="absolute bg-blue-500/20 border border-blue-500 z-[9999] pointer-events-none"
              style={boxStyle}
            />
          )}

          <div className="absolute inset-0 bg-[radial-gradient(#262626_1px,transparent_1px)] [background-size:20px_20px] opacity-30 pointer-events-none" />
          
          <div className="relative w-full h-full">
            {rootBlocks.map((block) => (
              <BlockRenderer key={block.id} block={block} />
            ))}
          </div>

          {blocks.length === 0 && (
            <div className="absolute inset-0 flex flex-col items-center justify-center text-neutral-600 pointer-events-none">
              <p className="text-lg font-medium">Sua ficha está vazia</p>
              <p className="text-sm italic">Use a barra lateral para adicionar blocos</p>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}