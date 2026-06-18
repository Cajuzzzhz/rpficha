import { create } from 'zustand';

// Removemos 'texto' e 'numero', adicionamos 'celula'
export type BlockType = 'celula' | 'container' | 'imagem' | 'barra';

export interface BlockData {
  id: string;
  type: BlockType;
  x: number;
  y: number;
  w: number;
  h: number;
  content: string; 
  parentId: string | null;
  locked: boolean;
  showHeader: boolean;
  headerName: string;
  invisible: boolean;
  imageUrl?: string;
  
  // Propriedades da Barra Avançada
  barMaxId?: string;       
  barCurrentId?: string;   
  barColorLow?: string;    
  barColorMid?: string;    
  barColorHigh?: string;   
  barFillImage?: string;   
}

interface FichaState {
  blocks: BlockData[];
  selectedBlockIds: string[];
  setSelectedBlockIds: (ids: string[]) => void;
  toggleBlockSelection: (id: string) => void;
  moveBlocks: (ids: string[], dx: number, dy: number) => void;
  addBlock: (type: BlockType, parentId?: string | null) => void;
  updateBlockPosition: (id: string, x: number, y: number) => void;
  updateBlockSize: (id: string, w: number, h: number) => void;
  updateBlockContent: (id: string, newContent: string) => void;
  updateBlockSettings: (id: string, settings: Partial<BlockData>) => void; 
  removeBlock: (id: string) => void;
}

export const useFichaStore = create<FichaState>((set) => ({
  blocks: [],
  selectedBlockIds: [],

  setSelectedBlockIds: (ids) => set({ selectedBlockIds: ids }),

  toggleBlockSelection: (id) => set((state) => ({
    selectedBlockIds: state.selectedBlockIds.includes(id)
      ? state.selectedBlockIds.filter(i => i !== id)
      : [...state.selectedBlockIds, id]
  })),

  moveBlocks: (ids, dx, dy) => set((state) => ({
    blocks: state.blocks.map(b => 
      ids.includes(b.id) ? { ...b, x: b.x + dx, y: b.y + dy } : b
    )
  })),

  addBlock: (type, parentId = null) => set((state) => {
    const newBlock: BlockData = {
      id: Math.random().toString(36).substring(7),
      type,
      x: parentId ? 10 : 100,
      y: parentId ? 50 : 50,
      w: type === 'container' ? 400 : type === 'barra' ? 250 : 150,
      h: type === 'container' ? 300 : type === 'barra' ? 60 : 100, // Tamanhos padrão
      content: type === 'celula' ? '' : '10', // Célula começa vazia
      parentId,
      locked: false,
      showHeader: false,
      invisible: false,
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
    blocks: state.blocks.filter(b => b.id !== id && b.parentId !== id),
    selectedBlockIds: state.selectedBlockIds.filter(selectedId => selectedId !== id)
  })),
}));