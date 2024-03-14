import { TextField } from "@mui/material";
import { FC } from "react";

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
}

const TextInput: FC<TextInputProps> = (props: TextInputProps) => {
  function handleChange(event: React.ChangeEvent<HTMLInputElement>) {
    props.setValue(event.target.value);
  }
  return (
    <div>
      <TextField multiline={props.multiline} rows={props.rows} maxRows={props.maxRows} error={props.isValid} value={props.value} onChange={handleChange} id="outlined-basic" label={props.label} variant={props.variant} placeholder={props.placeholder} />
    </div>
  );
};

export default TextInput;

