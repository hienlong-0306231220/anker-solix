import { IAdPosition } from "@/interfaces/model/IAdvertise.interface";
import { create } from "zustand";

interface LoadingState {
  banner: Record<string, IAdPosition>;
  setBanner: (banner: Record<string, IAdPosition>) => void;
}

export const useStateStore = create<LoadingState>((set) => ({
  banner: {},
  setBanner: (banner) => set({ banner }),
}));
