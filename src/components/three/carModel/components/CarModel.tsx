import * as THREE from "three";
import useCarModelAnimation from "@/components/three/carModel/animations/useCarModelAnimation";
import useMeshTraverser from "@/components/three/carModel/hooks/useMeshTraverser";
import useMeshDisposer from "@/components/three/carModel/hooks/useMeshDisposer";
import { useLoader } from "@react-three/fiber";
import type { CarModelProps } from "@/types";

const CarModel = ({
  model,
  modelPosition = [0, 0, 0],
  carPartMeshes,
}: CarModelProps) => {
  const [
    texturePlate,
    textureRoughness,
    textureDisplacement,
    textureNormal,
    textureTire,
    textureBrakeCup,
  ] = useLoader(THREE.TextureLoader, [
    "/textures/car/plate.jpg",
    "/textures/car/roughness.jpg",
    "/textures/car/displacement.jpg",
    "/textures/car/normalGL.jpg",
    "/textures/car/tire.png",
    "/textures/car/brakeCup.png",
  ]);

  useCarModelAnimation({ model });

  useMeshTraverser({
    carPartMeshes,
    textures: {
      texturePlate,
      textureRoughness,
      textureDisplacement,
      textureNormal,
      textureTire,
      textureBrakeCup,
    },
    model,
  });

  useMeshDisposer({ model });

  return (
    <primitive
      object={model.scene}
      scale={[0.5, 0.5, 0.5]}
      position={modelPosition}
    />
  );
};

export default CarModel;
