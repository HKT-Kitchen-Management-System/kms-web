import { Text } from "../text";
import { useStyles } from "./styles";

export interface ButtonProps {
  text: string;
  onClick: () => void;
  disabled?: boolean;
  loading?: boolean;
  spinnerColor?: string
  fullWidth?: boolean
}
export function Button(props: ButtonProps) {
  const $styles = useStyles(props)

  return (
    <button onClick={props.onClick} style={$styles.button} className="hover:opacity-70">
      <Text text={props.text} color={'white'} variant='body1' />
    </button>
  );
}
