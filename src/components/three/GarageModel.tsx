import { useGLTF } from "@react-three/drei";

const GarageModel = () => {
  const { scene } = useGLTF("/models/Garage.glb");

  return <primitive object={scene} scale={[1, 1, 1]} position={[0, 0, 0]} />;
};

useGLTF.preload("/models/Garage.glb");

export default GarageModel;
