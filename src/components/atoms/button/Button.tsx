import { Icon, IconSizeType, IconType } from "../icon";
import { Text } from "../text";
import { SizeMapType, useStyles } from "./styles";
import ReactLoading from 'react-loading';


export interface ButtonProps {
  text: string;
  onClick: () => void;
  disabled?: boolean;
  loading?: boolean;
  spinnerColor?: string
  fullWidth?: boolean
  floating?: boolean
  iconLeft?: IconType
  iconRight?: IconType
  iconSize?: IconSizeType
  size?: SizeMapType
}
export function Button(props: ButtonProps) {
  const $styles = useStyles(props)

  return (
    <div className={props.disabled ? " cursor-default" : `transition duration-300 ease-in-out hover:opacity-40 `} style={$styles.buttonContainer}>
      <button disabled={props.disabled} onClick={props.onClick} style={$styles.button} className={props.disabled ? "cursor-default" : `transform active:scale-75 transition-transform`}>
        {!props.loading && props.iconLeft && <Icon icon={props.iconLeft} size={props.iconSize} />}
        {props.loading ? <ReactLoading type={'spin'} color={props.spinnerColor ?? 'white'} height={20} width={20} /> : <Text text={props.text} color={'white'} variant='body1' />}
        {!props.loading && props.iconRight && <Icon icon={props.iconRight} size={props.iconSize} />}
      </button>
    </div>
  );
}
