"use client"
import { useStyles } from "./styles";
import ReactLoading from 'react-loading';

export interface ButtonWrapperProps {
  onClick: () => void;
  disabled?: boolean;
  loading?: boolean;
  spinnerColor?: string
  children?: React.ReactNode
  fullWidth?: boolean
}
export function ButtonWrapper(props: ButtonWrapperProps) {
  const $styles = useStyles(props)

  return (
    <button onClick={props.onClick} style={$styles.button}>
      <div className={props.disabled ? "cursor-default w-full" : " w-full transform active:scale-75 transition-transform"}>
        {props.loading ? <ReactLoading type={'spin'} color={props.spinnerColor ?? 'white'} height={20} width={20} /> : props.children}
      </div>
    </button>
  );
}
