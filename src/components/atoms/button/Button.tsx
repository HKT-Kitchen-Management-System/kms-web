import { Text } from "../text";
import { useStyles } from "./styles";

export interface ButtonProps {
  text: string;
  onClick: () => void;
}
export function Button(props: ButtonProps) {
  const $styles = useStyles()

  return (
    <button onClick={props.onClick} style={$styles.button} className="hover:opacity-70">
      <Text text={props.text} color={'white'} variant='body1' />
    </button>
  );
}
