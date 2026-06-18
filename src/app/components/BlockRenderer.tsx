"use client";
import dynamic from 'next/dynamic';
import { BlockData } from "../../store/useFichaStore";
import BaseBlock from "./BaseBlock";
import CellBlock from "./blocks/CellBlock";
import ImageBlock from "./blocks/ImageBlock";
import BarBlock from "./blocks/BarBlock";

const ContainerBlock = dynamic(() => import("./blocks/ContainerBlock"), { 
  ssr: false,
  loading: () => <div className="p-2 text-white text-xs">Carregando...</div>
});

export default function BlockRenderer({ block }: { block: BlockData }) {
  const getContent = () => {
    switch (block.type) {
      case "celula": return <CellBlock block={block} />;
      case "imagem": return <ImageBlock block={block} />;
      case "barra": return <BarBlock block={block} />;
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