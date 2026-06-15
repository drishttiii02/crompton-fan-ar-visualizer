import { create } from "zustand";
import { fans, type FanProduct } from "@/lib/fans";

export type CameraStatus = "idle" | "requesting" | "ready" | "denied" | "unsupported" | "error";

export type CeilingPosition = {
  x: number;
  y: number;
  confidence: number;
};

type ARState = {
  cameraStatus: CameraStatus;
  ceiling: CeilingPosition;
  selectedFan: FanProduct;
  rotation: number;
  scale: number;
  offset: { x: number; y: number };
  trackingDrift: { x: number; y: number };
  setCameraStatus: (status: CameraStatus) => void;
  setCeiling: (ceiling: CeilingPosition) => void;
  setSelectedFan: (fan: FanProduct) => void;
  setRotation: (rotation: number) => void;
  setScale: (scale: number) => void;
  setOffset: (offset: { x: number; y: number }) => void;
  setTrackingDrift: (drift: { x: number; y: number }) => void;
  resetPlacement: () => void;
};

const initialCeiling: CeilingPosition = { x: 0.5, y: 0.28, confidence: 0 };

export const useARStore = create<ARState>((set) => ({
  cameraStatus: "idle",
  ceiling: initialCeiling,
  selectedFan: fans[0],
  rotation: 0,
  scale: 1,
  offset: { x: 0, y: 0 },
  trackingDrift: { x: 0, y: 0 },
  setCameraStatus: (cameraStatus) => set({ cameraStatus }),
  setCeiling: (ceiling) => set({ ceiling }),
  setSelectedFan: (selectedFan) => set({ selectedFan }),
  setRotation: (rotation) => set({ rotation }),
  setScale: (scale) => set({ scale }),
  setOffset: (offset) => set({ offset }),
  setTrackingDrift: (trackingDrift) => set({ trackingDrift }),
  resetPlacement: () =>
    set({
      ceiling: initialCeiling,
      rotation: 0,
      scale: 1,
      offset: { x: 0, y: 0 },
      trackingDrift: { x: 0, y: 0 },
    }),
}));
