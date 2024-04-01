"use client"
import { FC } from "react";
import React from "react";
import Select, { SelectChangeEvent } from '@mui/material/Select';
import InputLabel from '@mui/material/InputLabel';
import { MenuItem } from "@mui/material";

export type SelectOption = {
  label: string;
  value: any;
  bg?: string;
}
export interface SelectInputProps {
  name: string;
  label?: string;
  value: string;
  setValue: (value: string) => void;
  options: SelectOption[];
  fullWidth: boolean;
}

function getOptionBg(value: string, options: SelectOption[]) {
  for (const option of options) {
    if (option.value === value) {
      if (!option.bg) {
        return '';
      }
      return option.bg;
    }
  }
  return '';
}

const SelectInput: FC<SelectInputProps> = (props: SelectInputProps) => {
  const handleChange = (event: SelectChangeEvent) => {
    props.setValue(event.target.value as string);
  };

  return (
    <>
      {
        props.label && <InputLabel id="demo-simple-select-label">{props.label}</InputLabel>
      }
      <Select
        value={props.value}
        label={props.label}
        onChange={handleChange}
        fullWidth={props.fullWidth}
        sx={{ background: getOptionBg(props.value, props.options) }}
      >
        {
          props.options.map((option, index) => {
            return <MenuItem key={index} value={option.value}>{option.label}</MenuItem>
          })
        }
      </Select>
    </>
  )
};

export default SelectInput;

