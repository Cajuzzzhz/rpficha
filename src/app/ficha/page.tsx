"use client";
import Link from "next/link";
import { useFichaStore } from "../../store/useFichaStore";
import BlockRenderer from "../components/BlockRenderer";
import Sidebar from "../components/Sidebar";
import { Home, Save, Share2 } from "lucide-react";

export default function FichaPage() {
  const { blocks } = useFichaStore();

  // Filtramos apenas os blocos que não têm pai para renderizar na raiz da mesa
  const rootBlocks = blocks.filter((b) => b.parentId === null);

  return (
    <div className="flex h-screen w-screen bg-neutral-950 text-white overflow-hidden">
      {/* 1. SIDEBAR (Componente que criamos anteriormente) */}
      <Sidebar />

      {/* 2. ÁREA PRINCIPAL (Header + Mesa Virtual) */}
      <div className="flex flex-col flex-1 h-full relative ml-14">
        
        {/* HEADER SUPERIOR */}
        <header className="h-12 w-full bg-neutral-900/80 backdrop-blur-md border-b border-neutral-800 flex items-center justify-between px-4 z-50">
          <div className="flex items-center gap-4">
            <Link 
              href="/" 
              className="flex items-center gap-2 text-neutral-400 hover:text-white transition-colors group"
            >
              <div className="p-1.5 rounded-lg bg-neutral-800 group-hover:bg-neutral-700 transition-colors">
                <Home size={18} />
              </div>
              <span className="font-bold text-sm">RPficha</span>
            </Link>
            
            <div className="h-4 w-px bg-neutral-700 mx-2" />
            
            <h2 className="text-sm font-medium text-neutral-300 italic">
              Edição de Ficha Personalizada
            </h2>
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

        {/* 3. MESA VIRTUAL (ONDE OS BLOCOS FICAM) */}
<main 
  id="canvas" // Adicionamos este ID
  className="flex-1 relative overflow-hidden bg-neutral-950" // Mudei overflow-auto para hidden para evitar conflitos
>
  <div className="absolute inset-0 bg-[radial-gradient(#262626_1px,transparent_1px)] bg-size-[20px_20px] opacity-30 pointer-events-none" />
  
  {/* Removi o p-10 que podia deslocar o clique */}
  <div className="relative w-full h-full">
    {rootBlocks.map((block) => (
      <BlockRenderer key={block.id} block={block} />
    ))}
  </div>
</main>
      </div>
    </div>
  );
}