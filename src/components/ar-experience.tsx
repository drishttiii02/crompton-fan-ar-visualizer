import { ARCanvas } from "@/components/ar-canvas";
import { BottomSheet } from "@/components/bottom-sheet";
import { CameraView } from "@/components/camera-view";
import { MobileControls } from "@/components/mobile-controls";
import { SidePanel } from "@/components/side-panel";
import { TopBar } from "@/components/top-bar";

export function ARExperience() {
  return (
    <main className="relative h-dvh w-screen overflow-hidden bg-ink">
      <CameraView />
      <ARCanvas />
      <TopBar />
      <MobileControls />
      <SidePanel />
      <BottomSheet />
    </main>
  );
}
