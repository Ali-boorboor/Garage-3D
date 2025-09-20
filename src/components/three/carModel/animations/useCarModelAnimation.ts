import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import type { GLTF } from "three/examples/jsm/Addons.js";
import type { ObjectMap } from "@react-three/fiber";

type UseCarModelAnimationProps = { model: GLTF & ObjectMap };

const useCarModelAnimation = ({ model }: UseCarModelAnimationProps) => {
  useGSAP(() => {
    gsap.from(model.scene.position, {
      x: 2,
      duration: 1,
      ease: "power2.out",
    });
  }, [model]);
};

export default useCarModelAnimation;
