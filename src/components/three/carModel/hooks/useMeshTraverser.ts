import * as THREE from "three";
import useColorPickerStore from "@/stores/useColorPickerStore";
import createMaterials from "@/components/three/carModel/utils/createMaterials";
import { useEffect } from "react";
import type { Textures } from "@/components/three/carModel/types";
import type { GLTF } from "three/examples/jsm/Addons.js";
import type { ObjectMap } from "@react-three/fiber";
import type { CarPartMeshes } from "@/types";

type UseMeshTraverserProps = {
  carPartMeshes: CarPartMeshes;
  textures: Textures;
  model: GLTF & ObjectMap;
};

const useMeshTraverser = ({
  carPartMeshes,
  textures,
  model,
}: UseMeshTraverserProps) => {
  const { carBodyColor, carLightsColor, carDetailsColor } =
    useColorPickerStore();

  useEffect(() => {
    const materials = createMaterials(
      { body: carBodyColor, lights: carLightsColor, details: carDetailsColor },
      textures
    );

    model.scene.traverse((child) => {
      const mesh = child as THREE.Mesh;
      if (!mesh.isMesh) return;

      // Check each mesh part dynamically and set new mesh for them based on createMaterials output
      for (const [key, meshNames] of Object.entries(carPartMeshes)) {
        if (meshNames.includes(child.name)) {
          mesh.material = materials[key as keyof typeof materials]();
          break;
        }
      }
    });
  }, [
    carBodyColor,
    carLightsColor,
    carDetailsColor,
    carPartMeshes,
    model,
    textures,
  ]);
};

export default useMeshTraverser;
