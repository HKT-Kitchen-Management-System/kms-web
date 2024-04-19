"use client"
import { UseFormRegister } from "react-hook-form";
import * as React from 'react';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { DateTimePicker } from '@mui/x-date-pickers/DateTimePicker';
import { Dayjs } from 'dayjs'; // Import dayjs for date formatting
import { useStyles } from "./styles";

export interface DateTimeInputProps {
  label: string;
  name?: string;
  register?: UseFormRegister<any>;
  value?: Dayjs;
  onChange: (value: Dayjs | null) => void;
  type: 'inline' | 'modal'
  setValue?: (value: string) => void;
  fullWidth?: boolean;
  isValid?: boolean;
}

function DateTimeInput(props: DateTimeInputProps) {
  const { label, name, register, value, onChange, type, setValue, fullWidth } = props;
  const $styles = useStyles(fullWidth);

  if (type == 'modal') return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <DateTimePicker
        value={value}
        sx={{ width: '100%' }}
        onChange={props.onChange}
        format="HH:mm DD/MM/YYYY"
        label={label} />
    </LocalizationProvider>
  );
}


export default DateTimeInput;

