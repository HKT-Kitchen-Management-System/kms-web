import React from 'react';
import { DragDropContext, Draggable, DropResult } from "react-beautiful-dnd";
import { StrictModeDroppable } from './StrictModeDroppable';

export type DndItem = { id: string, content: React.ReactNode }
export interface DndListProps {
  setItems: (items: DndItem[]) => void;
  items: DndItem[];
  getListItemStyle: (isDragging: boolean) => React.CSSProperties;
  getListContainerStyle: (isDraggingOver: boolean) => React.CSSProperties;
  updateItemPosition: (itemId: number, betweenItemIds: (number | null)[]) => void;
  disabled?: boolean;
  children?: React.ReactNode;
}

export function DndList(props: DndListProps) {

  const onDragEnd = (result: DropResult) => {
    if (!result.destination) {
      return;
    }

    const reorderedItems = reorder(
      props.items,
      result.source.index,
      result.destination.index
    );

    const betweenItemIds: (number | null)[] = []
    if (result.destination.index === 0) {
      betweenItemIds.push(null)
      betweenItemIds.push(parseInt(reorderedItems[result.destination.index + 1].id))
    }
    else if (result.destination.index === reorderedItems.length - 1) {
      betweenItemIds.push(parseInt(reorderedItems[result.destination.index - 1].id))
      betweenItemIds.push(null)
    }
    else {
      betweenItemIds.push(parseInt(reorderedItems[result.destination.index - 1].id))
      betweenItemIds.push(parseInt(reorderedItems[result.destination.index + 1].id))
    }

    props.updateItemPosition(parseInt(props.items[result.source.index].id), betweenItemIds)
    props.setItems(reorderedItems);
  };

  function reorder(list: { id: string; content: React.ReactNode; }[], startIndex: number, endIndex: number) {
    const result = Array.from(list);
    const [removed] = result.splice(startIndex, 1);
    result.splice(endIndex, 0, removed);
    return result;
  }

  return (
    <DragDropContext onDragEnd={onDragEnd}>
      {props.children}
      <StrictModeDroppable droppableId="droppable">
        {(provided, snapshot) => (
          <div
            {...provided.droppableProps}
            ref={provided.innerRef}
            style={props.getListContainerStyle(snapshot.isDraggingOver)}
          >
            {props.items.map((item, index) => (
              <Draggable isDragDisabled={props.disabled} shouldRespectForcePress={true} key={item.id} draggableId={item.id} index={index}>
                {(provided, snapshot) => (
                  <div
                    ref={provided.innerRef}
                    {...provided.draggableProps}
                    {...provided.dragHandleProps}
                    style={{
                      ...provided.draggableProps.style,
                      ...props.getListItemStyle(snapshot.isDragging),
                      // position: 'static',
                      left: "auto !important",
                      top: "auto !important",

                    }}
                  >
                    {item.content}
                  </div>
                )}
              </Draggable>
            ))}
            {provided.placeholder}
          </div>
        )}
      </StrictModeDroppable>
    </DragDropContext>
  );
}
