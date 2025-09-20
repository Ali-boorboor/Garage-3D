import Scene from "@/Scene";
import Loading from "@/components/ui/loading";
import CarCustomizer from "@/components/ui/CarCustomizer";
import { PresentationControls } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { Suspense } from "react";

const App = () => {
  return (
    <div className="w-screen h-screen">
      <CarCustomizer />

      <Canvas
        camera={{ position: [2, 1, 2], far: 45 }}
        className="touch-none bg-stone-800"
      >
        <PresentationControls
          polar={[-0.1, Math.PI / 4]}
          speed={1.5}
          zoom={0.5}
          global
        >
          <Suspense fallback={null}>
            <Scene />
          </Suspense>
        </PresentationControls>
      </Canvas>

      <Loading />
    </div>
  );
};

export default App;
