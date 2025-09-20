import type { ChangeEventHandler } from "react";

type ColorPickerProps = {
  value: string;
  setValue: ChangeEventHandler<HTMLInputElement>;
  label: string;
};

const ColorPicker = ({ value, setValue, label }: ColorPickerProps) => {
  return (
    <div className="flex flex-col justify-center items-center">
      <label
        htmlFor={`${label}-color-picker`}
        className="capitalize font-semibold text-xs text-center md:text-base"
      >
        {label}
      </label>
      <input
        id={`${label}-color-picker`}
        className="m-auto w-full"
        onChange={setValue}
        value={value}
        type="color"
      />
    </div>
  );
};

export default ColorPicker;
