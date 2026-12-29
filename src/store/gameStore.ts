import { create } from "zustand";

export type Role = "chauffeur" | "escort";
export type CameraMode = "driver" | "third";

type GameState = {
  screen: "menu" | "game";
  role: Role;
  camera: CameraMode;
  speed: number;
  mission: string;
  paused: boolean;
  setScreen: (screen: "menu" | "game") => void;
  setRole: (role: Role) => void;
  setCamera: (camera: CameraMode) => void;
  setSpeed: (speed: number) => void;
  setMission: (mission: string) => void;
  setPaused: (paused: boolean) => void;
};

export const useGameStore = create<GameState>((set) => ({
  screen: "menu",
  role: "chauffeur",
  camera: "driver",
  speed: 0,
  mission: "Penjemputan Kediaman Dinas",
  paused: false,
  setScreen: (screen) => set({ screen }),
  setRole: (role) => set({ role }),
  setCamera: (camera) => set({ camera }),
  setSpeed: (speed) => set({ speed }),
  setMission: (mission) => set({ mission }),
  setPaused: (paused) => set({ paused })
}));