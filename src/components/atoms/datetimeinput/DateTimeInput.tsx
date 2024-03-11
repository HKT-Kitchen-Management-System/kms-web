import { FC } from "react";
import { UseFormRegister } from "react-hook-form";
import * as React from 'react';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { DateTimePicker } from '@mui/x-date-pickers/DateTimePicker';
interface DateTimeInputProps {
  label: string;
  name: string;
  register: UseFormRegister<any>;
  value: string;
  onChange: (value: string | null) => void;
}

const DateTimeInput: FC<DateTimeInputProps> = ({ label, name, value, onChange }) => {
  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <DateTimePicker
        onChange={onChange}
        value={value}
        label={label} />
    </LocalizationProvider>
  );
};

export default DateTimeInput;

