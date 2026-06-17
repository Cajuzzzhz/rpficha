"use client";
import { BlockData, useFichaStore } from "../../../store/useFichaStore";
import BlockRenderer from "../BlockRenderer";

export default function ContainerBlock({ block }: { block: BlockData }) {
  const { blocks} = useFichaStore();
  const myChildren = blocks.filter((b) => b.parentId === block.id);

  return (
    <div className="w-full h-full flex flex-col min-h-0">
      {/* Botões */}
      <div className="flex gap-2 p-1 border-b border-neutral-700 items-center bg-neutral-800/80 shrink-0">
        <span className="text-[9px] text-neutral-500 mr-auto font-bold uppercase px-1">
          {myChildren.length} blocos
        </span>
      </div>

      <div 
        id={`area-${block.id}`} 
        className="flex-1 relative w-full bg-black/20 overflow-hidden min-h-0"
      >
        {myChildren.map((childBlock) => (
          <BlockRenderer key={childBlock.id} block={childBlock} />
        ))}
      </div>
    </div>
  );
}