import * as THREE from "three";
import { useEffect } from "react";
import type { GLTF } from "three/examples/jsm/Addons.js";
import type { ObjectMap } from "@react-three/fiber";

const useMeshDisposer = ({ model }: { model: GLTF & ObjectMap }) => {
  useEffect(() => {
    return () => {
      model.scene.traverse((meshLayer) => {
        const mesh = meshLayer as THREE.Mesh;
        mesh?.geometry?.dispose();
        if (mesh.material) {
          (mesh.material as THREE.Material).dispose();
        }
      });
    };
  }, []);
};

export default useMeshDisposer;
