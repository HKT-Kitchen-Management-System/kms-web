"use client"
import * as React from 'react';
import dayjs, { Dayjs } from 'dayjs';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { TimePicker, TimePickerProps } from '@mui/x-date-pickers/TimePicker';

export interface TimeInputProps {
  value: Dayjs | null;
  setValue: (value: Dayjs | null) => void;
  fullWidth?: boolean;
}



//https://mui.com/x/react-date-pickers/base-concepts/
export default function TimeInput(props: TimeInputProps) {

  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <TimePicker
        className={props.fullWidth ? 'w-full' : ''}
        value={props.value}
        onChange={props.setValue}
        referenceDate={dayjs(Date.now())}
      />
    </LocalizationProvider>
  );
}
