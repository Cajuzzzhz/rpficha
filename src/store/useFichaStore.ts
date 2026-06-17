import { create } from 'zustand';

export type BlockType = 'texto' | 'numero' | 'container' | 'imagem' | 'barra';

export interface BlockData {
  id: string;
  type: BlockType;
  x: number;
  y: number;
  w: number;
  h: number;
  content: string; 
  parentId: string | null;
  // Novas propriedades
  locked: boolean;
  showHeader: boolean;
  headerName: string;
  imageUrl?: string;
  barMaxBlockId?: string; // ID do bloco que define o máximo da barra
  barCurrentBlockId?: string; // ID do bloco que define o atual
}

interface FichaState {
  blocks: BlockData[];
  addBlock: (type: BlockType, parentId?: string | null) => void;
  updateBlockPosition: (id: string, x: number, y: number) => void;
  updateBlockSize: (id: string, w: number, h: number) => void;
  updateBlockContent: (id: string, newContent: string) => void;
  updateBlockSettings: (id: string, settings: Partial<BlockData>) => void; // Função genérica para settings
  removeBlock: (id: string) => void;
}

export const useFichaStore = create<FichaState>((set) => ({
  blocks: [],

  addBlock: (type, parentId = null) => set((state) => {
    const newBlock: BlockData = {
      id: Math.random().toString(36).substring(7),
      type,
      x: parentId ? 10 : 100, // Agora nascem um pouco mais longe da sidebar
      y: parentId ? 50 : 50,
      w: type === 'container' ? 400 : type === 'barra' ? 250 : 150,
      h: type === 'container' ? 300 : type === 'barra' ? 60 : 100,
      content: type === 'numero' ? '10' : '',
      parentId,
      locked: false,
      showHeader: false,
      headerName: type.toUpperCase(),
    };
    return { blocks: [...state.blocks, newBlock] };
  }),

  updateBlockPosition: (id, x, y) => set((state) => ({
    blocks: state.blocks.map(b => b.id === id ? { ...b, x, y } : b)
  })),

  updateBlockSize: (id, w, h) => set((state) => ({
    blocks: state.blocks.map(b => b.id === id ? { ...b, w, h } : b)
  })),

  updateBlockContent: (id, content) => set((state) => ({
    blocks: state.blocks.map(b => b.id === id ? { ...b, content } : b)
  })),

  updateBlockSettings: (id, settings) => set((state) => ({
    blocks: state.blocks.map(b => b.id === id ? { ...b, ...settings } : b)
  })),

  removeBlock: (id) => set((state) => ({
    blocks: state.blocks.filter(b => b.id !== id && b.parentId !== id)
  })),
}));