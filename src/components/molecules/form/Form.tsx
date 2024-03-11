"use client"
import DateTimeInput from "@/components/atoms/datetimeinput/DateTimeInput";
import NumberInput from "@/components/atoms/numberinput/NumberInput";
import TextAreaInput from "@/components/atoms/textareainput/TextAreaInput";
import TextInput from "@/components/atoms/textinput/TextInput";
import { useForm, SubmitHandler, UseFormRegister } from "react-hook-form";

export interface Input {
  label: string;
  type: 'text' | 'email' | 'tel' | 'radio' | 'select' | 'number' | 'textarea' | 'datetime';
  name: string;
  options?: string[];
}

export interface FormProps {
  inputs: Input[];
}

export default function Form({ inputs }: FormProps) {
  const { register, handleSubmit, formState: { errors }, setValue, watch } = useForm();
  const onSubmit: SubmitHandler<{ [key: string]: string | boolean | Date }> = (data) => console.log(data);

  const watchedDateTimeValue = watch('dateTimeInput'); // Assuming your DateTime input's name is 'dateTimeInput'

  return (
    <form className="flex-col" onSubmit={handleSubmit(onSubmit)}>
      {inputs.map((input: Input, index) => {
        switch (input.type) {
          case 'text':
          case 'email':
          case 'tel':
            return (
              <div key={`${input.name} ${index}`} className="mb-2">
                <TextInput name={input.name} label={input.label} register={register} placeholder={input.label} />
              </div>
            );

          case 'number':
            return (
              <div key={input.name} className="mb-2">
                <NumberInput key={input.name} name={input.name} label={input.label} register={register} placeholder={input.label} />
              </div>
            );

          case 'datetime':
            return (
              <div key={`${input.name}${index}`} className="mb-2">
                <DateTimeInput
                  key={input.name}
                  name={input.name}
                  label={input.label}
                  register={register}
                  value={watchedDateTimeValue} // Pass the value from useForm's watch function
                  onChange={(value) => setValue(input.name, value)} // Update form value using setValue function
                />
              </div>
            );

          case 'textarea':
            return (
              <div key={`${input.name}${index}`} className="mb-4">
                <TextAreaInput key={input.name} name={input.name} label={input.label} register={register} placeholder={input.label} />
              </div>
            );

          case 'select':
            return (
              <div key={`${input.name} ${index}`} className="mb-2">
                <select key={input.name} {...register(input.name, { required: true })}>
                  {input.options?.map(option => (
                    <option key={option} value={option}>{option}</option>
                  ))}
                </select>
              </div>
            );

          default:
            return null;
        }
      })}
      <button type="submit" className="text-white bg-jungleGreen hover:bg-secondary-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm w-full sm:w-auto px-5 py-2.5 text-center">Submit</button>
    </form>
  );
}
