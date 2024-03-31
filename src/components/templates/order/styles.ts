import { OrderProps } from ".";
import { Completed, New, Terminated, Waiting } from "@/utils/order";

export function useStyles(props: OrderProps) {
  return {
    buttonContainer: {
      display: 'grid',
      marginTop: '1rem',
      gridTemplateColumns: props.order.status === 'NEW' ? '1fr 1fr' : '1fr 1fr 1fr',
      gap: '1rem',
    } as React.CSSProperties,
    acceptButton: {
      gridColumnStart: 1,
      gridColumnEnd: 2,
      display: !New(props.order) ? 'none' : 'block',
    } as React.CSSProperties,
    rejectButton: {
      display: !New(props.order) ? 'none' : 'block',
      gridColumnStart: 2,
      gridColumnEnd: 2,
    } as React.CSSProperties,
    seeMealArtistsButton: {
      height: '100%',
      display: New(props.order) ? 'none' : 'block',
      gridColumnStart: 1,
      gridColumnEnd: 2,
      gridRowStart: 1,
      gridRowEnd: 2,
    } as React.CSSProperties,
    seeMenuOptionsButton: {
      display: New(props.order) ? 'none' : 'block',
      gridColumnStart: 2,
      gridColumnEnd: 3,
      gridRowStart: 1,
      gridRowEnd: 2,
    } as React.CSSProperties,
    addEventButton: {
      gridColumnStart: 3,
      height: '100%',
      gridColumnEnd: 4,
      gridRowStart: 1,
      gridRowEnd: 2,
      display: New(props.order) ? 'none' : 'block',
    } as React.CSSProperties,
    completeOrderButton: {
      display: New(props.order) || Waiting(props.order) || Completed(props.order) || Terminated(props.order) ? 'none' : 'block',
      gridColumnStart: 2,
      gridColumnEnd: 3,
      gridRowStart: 2,
      gridRowEnd: 3,
    } as React.CSSProperties,
    terminateOrderButton: {
      gridColumnStart: 3,
      gridColumnEnd: 4,
      gridRowStart: 2,
      gridRowEnd: 3,
      display: New(props.order) || Completed(props.order) || Terminated(props.order) ? 'none' : 'block',
    } as React.CSSProperties,
  }
}
