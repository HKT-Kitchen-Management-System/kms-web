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
    <div className={props.disabled ? " cursor-default" : "transition duration-300 ease-in-out hover:opacity-40"} style={$styles.buttonContainer}>
      <button onClick={props.onClick} style={$styles.button} className={props.disabled ? "cursor-default" : "transform active:scale-75 transition-transform"}>
        {props.loading ? <ReactLoading type={'spin'} color={props.spinnerColor ?? 'white'} height={20} width={20} /> : props.children}
      </button>
    </div>
  );
}
