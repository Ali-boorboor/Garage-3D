import gsap from "gsap";
import { useProgress } from "@react-three/drei";
import { useGSAP } from "@gsap/react";
import { useRef } from "react";

const useLoaderAnimation = () => {
  const { active, total, loaded } = useProgress();
  const loaderRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const progressPercent = (loaded / total) * 100;

  useGSAP(() => {
    if (!loaderRef.current) return;

    gsap.to(loaderRef.current, {
      width: `${progressPercent}%`,
      duration: 0.4,
      ease: "power1.out",
    });
  }, [progressPercent]);

  useGSAP(() => {
    if (!containerRef.current) return;

    if (active && progressPercent < 100) {
      gsap.to(containerRef.current, { autoAlpha: 1, duration: 0.3 });
    }

    if (!active && progressPercent === 100) {
      gsap.to(containerRef.current, {
        autoAlpha: 0,
        duration: 0.3,
        delay: 0.4,
      });
    }
  }, [active, progressPercent]);

  return { loaderRef, containerRef };
};

export default useLoaderAnimation;
