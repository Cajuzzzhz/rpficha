import Link from "next/link";
import { Plus, Scroll, Swords, Dices, Ghost } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-neutral-950 text-white p-8">
      {/* Cabeçalho */}
      <header className="max-w-5xl mx-auto mb-12 mt-8 text-center md:text-left">
        <h1 className="text-5xl font-black bg-linear-to-r from-blue-500 to-emerald-400 bg-clip-text text-transparent mb-2">
          RPficha
        </h1>
        <p className="text-neutral-400 text-lg">
          Crie fichas de RPG complexas, modulares e 100% customizáveis.
        </p>
      </header>

      <main className="max-w-5xl mx-auto space-y-12">
        
        {/* Seção: Criar Nova Ficha */}
        <section>
          <h2 className="text-2xl font-bold text-neutral-200 mb-4 flex items-center gap-2">
            <Plus className="text-blue-500" /> Começar do Zero
          </h2>
          
          <Link href="/ficha" className="block w-full md:w-80">
            <div className="h-40 border-2 border-dashed border-neutral-700 hover:border-blue-500 hover:bg-neutral-900/50 transition-all rounded-xl flex flex-col items-center justify-center text-neutral-400 hover:text-blue-400 cursor-pointer group">
              <Plus className="w-10 h-10 mb-2 group-hover:scale-110 transition-transform" />
              <span className="font-semibold">Ficha em Branco</span>
            </div>
          </Link>
        </section>

        {/* Seção: Templates de Sistemas */}
        <section>
          <h2 className="text-2xl font-bold text-neutral-200 mb-4 flex items-center gap-2">
            <Scroll className="text-emerald-500" /> Templates Prontos
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* Template Ordem Paranormal */}
            <Link href="/ficha?template=ordem">
              <div className="bg-neutral-900 border border-neutral-800 hover:border-red-500 hover:shadow-[0_0_15px_rgba(239,68,68,0.2)] transition-all rounded-xl p-6 h-40 flex flex-col justify-between cursor-pointer group">
                <div className="flex justify-between items-start">
                  <h3 className="text-xl font-bold text-neutral-100 group-hover:text-red-400 transition-colors">
                    Ordem Paranormal
                  </h3>
                  <Ghost className="text-neutral-600 group-hover:text-red-500" />
                </div>
                <p className="text-sm text-neutral-500">
                  Ficha completa com blocos de perícias, sanidade e rituais.
                </p>
              </div>
            </Link>

            {/* Template D&D 5e */}
            <Link href="/ficha?template=dnd">
              <div className="bg-neutral-900 border border-neutral-800 hover:border-amber-500 hover:shadow-[0_0_15px_rgba(245,158,11,0.2)] transition-all rounded-xl p-6 h-40 flex flex-col justify-between cursor-pointer group">
                <div className="flex justify-between items-start">
                  <h3 className="text-xl font-bold text-neutral-100 group-hover:text-amber-400 transition-colors">
                    Dungeons & Dragons 5e
                  </h3>
                  <Swords className="text-neutral-600 group-hover:text-amber-500" />
                </div>
                <p className="text-sm text-neutral-500">
                  Calculo automático de modificadores e testes de resistência.
                </p>
              </div>
            </Link>

            {/* Template Genérico / Regras da Casa */}
            <Link href="/ficha?template=custom">
              <div className="bg-neutral-900 border border-neutral-800 hover:border-purple-500 hover:shadow-[0_0_15px_rgba(168,85,247,0.2)] transition-all rounded-xl p-6 h-40 flex flex-col justify-between cursor-pointer group">
                <div className="flex justify-between items-start">
                  <h3 className="text-xl font-bold text-neutral-100 group-hover:text-purple-400 transition-colors">
                    Regras da Casa
                  </h3>
                  <Dices className="text-neutral-600 group-hover:text-purple-500" />
                </div>
                <p className="text-sm text-neutral-500">
                  Layout balanceado para sistemas D20 customizados.
                </p>
              </div>
            </Link>

          </div>
        </section>

      </main>
    </div>
  );
}