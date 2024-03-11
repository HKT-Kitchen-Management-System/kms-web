import { FC } from "react";
import { UseFormRegister } from "react-hook-form";

export interface TextInputProps {
  label: string;
  placeholder: string;
  name: string;
  register: UseFormRegister<any>;
}

const TextInput: FC<TextInputProps> = ({ label, name, register, placeholder }) => {
  return (
    <div>
      {
        label &&
        <label className="block text-gray-700 text-sm font-bold mb-2">
          {label}
        </label>
      }
      <input
        className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
        type="text"
        placeholder={placeholder ?? label}
        {...register(name, { required: true, maxLength: 80 })}
      />
    </div>
  );
};

export default TextInput;

