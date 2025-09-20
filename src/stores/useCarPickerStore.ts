import { create } from "zustand";
import type { Cars } from "@/types";

type UseCarPickerStore = {
  car: Cars;

  setCar: (car: Cars) => void;
};

const useCarPickerStore = create<UseCarPickerStore>((set, get) => ({
  car: "Mclaren",

  setCar: (car) => {
    const hasCarChanged = get().car !== car;

    hasCarChanged && set({ car });
  },
}));

export default useCarPickerStore;
