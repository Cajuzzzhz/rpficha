"use client";
import { BlockData, useFichaStore } from "../../../store/useFichaStore";

export default function TextBlock({ block }: { block: BlockData }) {
  const { updateBlockContent } = useFichaStore();

  return (
    <textarea
      value={block.content}
      onChange={(e) => updateBlockContent(block.id, e.target.value)}
      className="w-full h-full bg-transparent text-white resize-none outline-none p-1 placeholder-neutral-500"
      placeholder="Digite seu texto aqui..."
    />
  );
}