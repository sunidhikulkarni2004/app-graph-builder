import { create } from 'zustand';

type NodeData = {
  id: string;
  data: {
    label: string;
  };
};

type AppState = {
  selectedNode: NodeData | null;
  setSelectedNode: (node: NodeData | null) => void;
};

export const useAppStore = create<AppState>((set) => ({
  selectedNode: null,
  setSelectedNode: (node) => set({ selectedNode: node }),
}));
