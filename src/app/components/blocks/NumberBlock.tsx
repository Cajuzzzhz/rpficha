"use client";
import { BlockData, useFichaStore } from "../../../store/useFichaStore";

export default function NumberBlock({ block }: { block: BlockData }) {
  const { updateBlockContent } = useFichaStore();

  return (
    <div className="flex flex-col items-center justify-center h-full">
      <input
        type="number"
        value={block.content}
        onChange={(e) => updateBlockContent(block.id, e.target.value)}
        className="w-full text-center bg-transparent text-4xl font-black text-white outline-none"
      />
    </div>
  );
}