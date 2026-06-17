"use client";
import dynamic from 'next/dynamic';
import { BlockData } from "../../store/useFichaStore";
import BaseBlock from "./BaseBlock";
import TextBlock from "./blocks/TextBlock";
import NumberBlock from "./blocks/NumberBlock";

// Importação dinâmica do Container para quebrar o loop infinito de arquivos
const ContainerBlock = dynamic(() => import("./blocks/ContainerBlock"), { 
  ssr: false,
  loading: () => <div className="p-2 text-white text-xs">Carregando...</div>
});

export default function BlockRenderer({ block }: { block: BlockData }) {
  // Função que escolhe o que vai dentro do BaseBlock
  const getContent = () => {
    switch (block.type) {
      case "texto": return <TextBlock block={block} />;
      case "numero": return <NumberBlock block={block} />;
      case "container": return <ContainerBlock block={block} />;
      default: return null;
    }
  };

  return (
    <BaseBlock block={block}>
      {getContent()}
    </BaseBlock>
  );
}