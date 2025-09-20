import CarConfigs from "@/data/CarConfigs";
import Lights from "@/components/three/Lights";
import CarModel from "@/components/three/carModel";
import GarageModel from "@/components/three/GarageModel";
import useCarPickerStore from "@/stores/useCarPickerStore";
import { DRACOLoader, GLTFLoader } from "three/examples/jsm/Addons.js";
import { useLoader } from "@react-three/fiber";
import { useMemo } from "react";

const Scene = () => {
  const { car } = useCarPickerStore();

  const { model, modelPosition, carPartMeshes } = CarConfigs[car];

  const gltfModel = useLoader(
    GLTFLoader,
    model,
    useMemo(
      () => (loader) => {
        const dracoLoader = new DRACOLoader();
        dracoLoader.setDecoderPath("/draco/");
        loader.setDRACOLoader(dracoLoader);
      },
      [model]
    )
  );

  return (
    <>
      <Lights />

      <GarageModel />

      <CarModel
        model={gltfModel}
        modelPosition={modelPosition}
        carPartMeshes={carPartMeshes}
      />
    </>
  );
};

export default Scene;
