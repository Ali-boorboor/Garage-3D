import type { GLTF } from "three/examples/jsm/Addons.js";
import type { ObjectMap } from "@react-three/fiber";

type Cars = "Mclaren" | "Porsche" | "Jiotto";

type CarPartMeshes = {
  details: string[];
  body: string[];
  lights: string[];
  tires: string[];
  windows: string[];
  plate: string[];
  brakeCups?: string[];
};

type CarModelProps<TModel = GLTF & ObjectMap> = {
  model: TModel;
  modelPosition?: [number, number, number];
  carPartMeshes: CarPartMeshes;
};

type CarConfig = CarModelProps<string>;

export type { Cars, CarPartMeshes, CarModelProps, CarConfig };
