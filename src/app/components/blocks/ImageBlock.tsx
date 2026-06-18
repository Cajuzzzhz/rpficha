/* eslint-disable @next/next/no-img-element */
"use client";
import { useRef } from "react";
import { BlockData, useFichaStore } from "../../../store/useFichaStore";
import { Upload } from "lucide-react";

export default function ImageBlock({ block }: { block: BlockData }) {
  const { updateBlockSettings } = useFichaStore();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        updateBlockSettings(block.id, { imageUrl: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="w-full h-full flex flex-col items-center justify-center relative overflow-hidden group bg-black/10">
      <input type="file" ref={fileInputRef} onChange={handleFileUpload} className="hidden" accept="image/*" />

      {!block.imageUrl || block.imageUrl === "" ? (
        <div 
          onClick={() => fileInputRef.current?.click()}
          className="flex flex-col items-center gap-3 cursor-pointer hover:bg-neutral-700/50 p-6 rounded-2xl transition-all border-2 border-dashed border-neutral-700 hover:border-blue-500 group"
        >
          <Upload size={32} className="text-neutral-500 group-hover:text-blue-500 transition-colors" />
          <div className="flex flex-col items-center">
            <span className="text-[10px] font-black uppercase text-neutral-400 group-hover:text-white">Selecionar Imagem</span>
            <span className="text-[8px] text-neutral-600 uppercase mt-1">PNG, JPG ou GIF</span>
          </div>
        </div>
      ) : (
        <img 
          src={block.imageUrl} 
          alt="RPG" 
          className="w-full h-full object-contain pointer-events-none" 
        />
      )}
    </div>
  );
}