/* eslint-disable @next/next/no-img-element */
"use client";
import { BlockData, useFichaStore } from "../../../store/useFichaStore";
import { ImageIcon } from "lucide-react";

export default function ImageBlock({ block }: { block: BlockData }) {
  const { updateBlockSettings } = useFichaStore();

  return (
    <div className="w-full h-full flex items-center justify-center bg-black/20 group">
      {!block.imageUrl ? (
        <div className="flex flex-col items-center gap-2 p-4 w-full">
          <ImageIcon className="text-neutral-600" size={32} />
          <input 
            type="text"
            placeholder="URL da Imagem..."
            className="bg-neutral-900 text-[10px] text-white p-2 rounded border border-neutral-700 w-full outline-none focus:border-blue-500"
            onBlur={(e) => updateBlockSettings(block.id, { imageUrl: e.target.value })}
          />
        </div>
      ) : (
        <div className="relative w-full h-full">
          <img src={block.imageUrl} alt="RPG" className="w-full h-full object-contain" />
          <button 
            onClick={() => updateBlockSettings(block.id, { imageUrl: '' })}
            className="absolute top-2 right-2 bg-black/70 text-white text-[8px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity"
          >Trocar Imagem</button>
        </div>
      )}
    </div>
  );
}