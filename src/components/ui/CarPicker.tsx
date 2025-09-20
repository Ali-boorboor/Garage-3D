import useCarPicker from "@/stores/useCarPickerStore";
import type { ChangeEvent } from "react";
import type { Cars } from "@/types";

const CarPicker = () => {
  const { car, setCar } = useCarPicker();

  const carOptions: Cars[] = ["Mclaren", "Porsche", "Jiotto"];

  const handleCarChange = (e: ChangeEvent<HTMLSelectElement>) => {
    const value = e.target.value as Cars;
    setCar(value);
  };

  return (
    <div className="flex flex-col justify-center items-center">
      <label
        htmlFor="car-picker"
        className="capitalize font-semibold text-xs text-center md:text-base"
      >
        car model
      </label>
      <select
        id="car-picker"
        className="m-auto w-full rounded-md border border-gray-400 p-1 text-sm"
        onChange={handleCarChange}
        value={car}
      >
        {carOptions.map((car) => (
          <option key={car} value={car}>
            {car}
          </option>
        ))}
      </select>
    </div>
  );
};

export default CarPicker;
