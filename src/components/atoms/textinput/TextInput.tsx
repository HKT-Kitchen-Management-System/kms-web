"use client"
import { TextField } from "@mui/material";
import { FC, HTMLInputTypeAttribute } from "react";
import { Icon, IconType } from "../icon";

export interface TextInputProps {
  label?: string;
  placeholder?: string;
  value: string;
  setValue?: (value: string) => void;
  variant: 'outlined' | 'standard' | 'filled';
  isValid: boolean;
  rows?: number;
  maxRows?: number;
  multiline?: boolean;
  type?: HTMLInputTypeAttribute
  style?: React.CSSProperties
  theme?: 'light'
  fullWidth?: boolean
  iconLeft?: IconType
  iconRight?: IconType
  onIconRightClick?: () => void
  disabled?: boolean
  filled?: boolean
  required?: boolean
  maxCharacters?: number
  helperText?: string
  error?: boolean
}

const TextInput: FC<TextInputProps> = (props: TextInputProps) => {
  function handleChange(event: React.ChangeEvent<HTMLInputElement>) {
    if (props.setValue) props.setValue(event.target.value);
  }

  return (
    <div className={`${props.fullWidth ? 'w-full' : ''} flex items-center`}>
      {props.iconLeft && <Icon icon={props.iconLeft} color='black' />}
      <TextField
        disabled={props.disabled}
        fullWidth={props.fullWidth}
        style={{ ...theme[props.theme ?? 'default'], ...props.style }}
        type={props.type ?? 'text'}
        multiline={props.multiline}
        sx={!props.isValid ? {
          "& input": { color: '#D32F2F' },
        } : {}}
        rows={props.rows}
        error={!props.isValid}
        value={props.value}
        onChange={handleChange}
        id="outlined-basic"
        label={props.label}
        variant={props.variant}
        placeholder={props.placeholder}
        // helperText={!props.isValid ? props.helperText ?? "Please enter in valid information" : ""}
        inputProps={{
          maxLength: props.maxCharacters ?? 1000
        }}
      />
      {props.iconRight && (
        <div>
          <Icon onClick={props.onIconRightClick} icon={props.iconRight} color='black' />
        </div>
      )}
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
