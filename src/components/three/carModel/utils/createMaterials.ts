import * as THREE from "three";
import type { Textures } from "@/components/three/carModel/types";

const createMaterials = (
  colors: { body: string; lights: string; details: string },
  textures: Textures
) => ({
  tires: () =>
    new THREE.MeshLambertMaterial({
      map: textures.textureTire,
      color: "#ccc",
    }),
  windows: () =>
    new THREE.MeshPhysicalMaterial({
      color: "black",
      transmission: 1,
      roughness: 0,
      metalness: 0,
      clearcoat: 1,
      clearcoatRoughness: 0,
      ior: 1.5,
    }),
  brakeCups: () =>
    new THREE.MeshStandardMaterial({
      map: textures.textureBrakeCup,
      color: "#ccc",
    }),
  body: () =>
    new THREE.MeshStandardMaterial({
      color: colors.body,
      metalness: 0.5,
      roughness: 0.5,
    }),
  lights: () =>
    new THREE.MeshPhysicalMaterial({
      color: colors.lights,
      transmission: 1,
      roughness: 0,
      metalness: 0,
      clearcoat: 1,
      clearcoatRoughness: 0,
      ior: 1.5,
    }),
  details: () =>
    new THREE.MeshStandardMaterial({
      color: colors.details,
      roughnessMap: textures.textureRoughness,
      normalMap: textures.textureNormal,
      displacementMap: textures.textureDisplacement,
      displacementScale: 0.01,
    }),
  plate: () =>
    new THREE.MeshStandardMaterial({
      map: textures.texturePlate,
    }),
});

export default createMaterials;
