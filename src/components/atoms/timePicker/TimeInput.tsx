"use client"
import * as React from 'react';
import dayjs, { Dayjs } from 'dayjs';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { TimePicker, TimePickerProps } from '@mui/x-date-pickers/TimePicker';

export interface TimeInputProps {
  value: Dayjs | null;
  setValue: (value: Dayjs | null) => void;
  label: string
  fullWidth?: boolean;
  filled?: boolean
  required?: boolean
  isValid?: boolean
  maxTime: Dayjs;
  minTime: Dayjs;
}



//https://mui.com/x/react-date-pickers/base-concepts/
export default function TimeInput(props: TimeInputProps) {

  return (
      <LocalizationProvider dateAdapter={AdapterDayjs}>
        <TimePicker
          className={props.fullWidth ? 'w-full' : ''}
          value={props.value}
          onChange={props.setValue}
          maxTime={props.maxTime}
          label={props.label}
          minTime={props.minTime}
          // sx={props.value === null ||
          //   props.value.hour() > props.maxTime.hour() || 
          //   props.value.hour() < props.minTime.hour()
          //   ? {
          //   "& label": { color: '#D32F2F' },
          //   "& input": { color: '#D32F2F' },
          //   "& fieldset": { borderColor: '#D32F2F' },
          //   "& p": { color: '#D32F2F' },
          //   } : {}}
          // slotProps={props.value === null ? {
          //   openPickerIcon: { fontSize: 'large' },
          //   openPickerButton: { color: 'error' },
          //   textField: {
          //     helperText: 'Please set the delivery time *'
          //   },
          // } : {
          //   openPickerIcon: { fontSize: 'large' },
          // }}
        />
        {/* <p>Please note, our working time is between {props.minTime.format("hh:mm A")} and {props.maxTime.format("hh:mm A")}</p> */}
      </LocalizationProvider>  
  );
}
