import CarPicker from "@/components/ui/CarPicker";
import ColorPicker from "@/components/ui/ColorPicker";
import useColorPickerStore from "@/stores/useColorPickerStore";
import { useProgress } from "@react-three/drei";

const CarCustomizer = () => {
  const {
    carBodyColor,
    setCarBodyColor,
    carLightsColor,
    setCarLightsColor,
    carDetailsColor,
    setCarDetailsColor,
  } = useColorPickerStore();

  const { progress } = useProgress();

  if (progress < 100) return null;

  return (
    <div className="fixed top-0 left-0 bg-stone-100/80 backdrop-blur-sm w-16 md:w-60 z-10 p-1 md:p-4 rounded-br-xl border-r-2 border-b-2 border-black shadow-sm shadow-black space-y-1 md:space-y-2">
      <CarPicker />
      <ColorPicker
        value={carBodyColor}
        setValue={(e) => setCarBodyColor(e.target.value)}
        label="body color"
      />
      <ColorPicker
        value={carLightsColor}
        setValue={(e) => setCarLightsColor(e.target.value)}
        label="lights color"
      />
      <ColorPicker
        value={carDetailsColor}
        setValue={(e) => setCarDetailsColor(e.target.value)}
        label="details color"
      />
    </div>
  );
};

export default CarCustomizer;
