"use client"
import { FC } from "react";
import { UseFormRegister } from "react-hook-form";
import * as React from 'react';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { DateTimePicker } from '@mui/x-date-pickers/DateTimePicker';
import TextField from '@mui/material/TextField';
import dayjs from 'dayjs'; // Import dayjs for date formatting
import { useStyles } from "./styles";

export interface DateTimeInputProps {
  label: string;
  name: string;
  register: UseFormRegister<any>;
  value: string;
  onChange: (value: string | null) => void;
  type: 'inline' | 'modal'
  setValue: (value: string) => void;
}

const DateTimeInput: FC<DateTimeInputProps> = ({ label, name, value, onChange, setValue, type = 'modal' }) => {
  const $styles = useStyles()
  const isValid = React.useMemo(() => {
    if (value === '') return false;
    if (dayjs(value, ["DD/MM/YY HH:mm a", "DD/MM/YY HH:mm"], true).isValid()) return true;
    return false;
  }, [value]);

  function handleDateChange(event: React.ChangeEvent<HTMLInputElement>) {
    setValue(event.target.value);
  }

  if (type == 'modal') return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <DateTimePicker
        onChange={onChange}
        value={value}
        label={label} />
    </LocalizationProvider>
  );
  return (
    <div style={$styles.container}>
      <TextField error={isValid} value={value} onChange={handleDateChange} id="outlined-basic" label={label} variant="outlined" />
    </div>
  )
};


export default DateTimeInput;

