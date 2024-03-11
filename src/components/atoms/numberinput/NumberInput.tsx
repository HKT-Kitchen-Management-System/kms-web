import { FC } from "react";
import { UseFormRegister } from "react-hook-form";

export interface NumberInputProps {
  label: string;
  placeholder: string;
  name: string;
  register: UseFormRegister<any>;
}

const NumberInput: FC<NumberInputProps> = ({ label, name, register, placeholder }) => {
  return (
    <div>
      {
        label &&
        <label className="block mb-2 text-sm font-medium text-gray-900">
          {label}
        </label>
      }
      <input
        className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-secondary-500 focus:border-secondary-500 block w-full p-2.5 "
        type="number"
        placeholder={placeholder ?? label}
        {...register(name, { required: true, maxLength: 80 })}
      />
    </div>
  );
};

export default NumberInput;

