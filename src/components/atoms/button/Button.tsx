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
  type?: 'primary' | 'danger' | 'secondary' | 'tertiary' | 'warning' | 'dark'
  fullHeight?: boolean
  bold?: boolean
}

const textMap = {
  primary: 'black',
  secondary: 'black',
  danger: 'black',
  tertiary: 'white',
  warning: 'black',
  dark: 'white'
}

export function Button(props: ButtonProps) {
  const $styles = useStyles(props)

  return (
    <button disabled={props.disabled} onClick={props.onClick} className={`${props.fullWidth && 'w-full'} ${props.fullHeight && 'h-full'}`}>
      <div style={$styles.button} className={props.disabled ? "cursor-default w-full" : `transform active:scale-75 transition-transform w-full`}>
        {!props.loading && props.iconLeft && <Icon icon={props.iconLeft} size={props.iconSize} />}
        {props.loading ? <ReactLoading type={'spin'} color={props.spinnerColor ?? 'white'} height={20} width={20} /> : <Text text={props.text} color={textMap[props.type ?? 'primary']} fontWeight={props.bold ? 'bold' : undefined} variant='button' />}
        {!props.loading && props.iconRight && <Icon icon={props.iconRight} size={props.iconSize} />}
      </div>
    </button>
  );
}
