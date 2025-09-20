import { create } from "zustand";

type UseColorPickerStore = {
  carBodyColor: string;
  carLightsColor: string;
  carDetailsColor: string;

  setCarBodyColor: (carBodyColor: string) => void;
  setCarLightsColor: (carLightsColor: string) => void;
  setCarDetailsColor: (carDetailsColor: string) => void;
};

const useColorPickerStore = create<UseColorPickerStore>((set, get) => ({
  carBodyColor: "#000000",
  carLightsColor: "#ffffff",
  carDetailsColor: "#0084d1",

  setCarBodyColor: (carBodyColor) => {
    const hasBodyColorChanged = get().carBodyColor !== carBodyColor;

    hasBodyColorChanged && set({ carBodyColor });
  },

  setCarLightsColor: (carLightsColor) => {
    const hasLightsColorChanged = get().carLightsColor !== carLightsColor;

    hasLightsColorChanged && set({ carLightsColor });
  },

  setCarDetailsColor: (carDetailsColor) => {
    const hasDetailsColorChanged = get().carDetailsColor !== carDetailsColor;

    hasDetailsColorChanged && set({ carDetailsColor });
  },
}));

export default useColorPickerStore;
