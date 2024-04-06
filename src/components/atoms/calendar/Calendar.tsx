"use client"
import * as React from 'react';
import { Dayjs } from 'dayjs';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { DateCalendar } from '@mui/x-date-pickers/DateCalendar';

export interface CalendarProps {
  value: Dayjs | null;
  setValue: (value: Dayjs | null) => void;
  fullWidth?: boolean;
  minDate?: Dayjs;
}

// https://mui.com/x/react-date-pickers/date-calendar/
export default function Calendar(props: CalendarProps) {
  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <DateCalendar
        value={props.value}
        onChange={props.setValue}
        disablePast
        minDate={props.minDate}
        className={props.fullWidth ? 'w-full' : 'flex w-fit'}
      />
    </LocalizationProvider>
  );
}

