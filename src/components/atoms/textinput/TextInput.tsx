"use client"
import { TextField } from "@mui/material";
import { FC, HTMLInputTypeAttribute } from "react";

export interface TextInputProps {
  label: string;
  placeholder: string;
  value: string;
  setValue: (value: string) => void;
  variant: 'outlined' | 'standard' | 'filled';
  isValid: boolean;
  rows?: number;
  maxRows?: number;
  multiline?: boolean;
  type?: HTMLInputTypeAttribute
  style?: React.CSSProperties
  theme?: 'light'
  fullWidth?: boolean
}

const TextInput: FC<TextInputProps> = (props: TextInputProps) => {
  function handleChange(event: React.ChangeEvent<HTMLInputElement>) {
    props.setValue(event.target.value);
  }

  return (
    <div className={`${props.fullWidth ? 'w-full' : ''}`}>
      <TextField
        fullWidth={props.fullWidth}
        style={{ ...theme[props.theme ?? 'default'], ...props.style }}
        type={props.type ?? 'text'}
        multiline={props.multiline}
        rows={props.rows}
        error={!props.isValid}
        value={props.value}
        onChange={handleChange}
        id="outlined-basic"
        label={props.label}
        variant={props.variant}
        placeholder={props.placeholder}
      />
    </div>
  );
};

export default TextInput;


const theme = {
  default: {} as React.CSSProperties,
  light: {
    backgroundColor: 'white',
  } as React.CSSProperties
}
