import React, { useState, ReactNode } from 'react';
import { DragDropContext, Droppable, Draggable, DropResult } from "react-beautiful-dnd";
import { StrictModeDroppable } from './StrictModeDroppable';

export type DndItem = { id: string, content: React.ReactNode }
export interface DndListProps {
  setItems: (items: DndItem[]) => void;
  items: DndItem[];
  getListItemStyle: (isDragging: boolean) => React.CSSProperties;
  getListContainerStyle: (isDraggingOver: boolean) => React.CSSProperties;
  children: React.ReactNode;
}

export function DndList(props: DndListProps) {
  const [children, setChildren] = useState<ReactNode[]>(props.children as ReactNode[]);

  const onDragEnd = (result: DropResult) => {
    if (!result.destination) {
      return;
    }

    const reorderedItems = reorder(
      props.items,
      result.source.index,
      result.destination.index
    );

    // Update the items order
    props.setItems(reorderedItems);
  };

  const reorder = (list: { id: string, content: React.ReactNode }[], startIndex: number, endIndex: number) => {
    const result = Array.from(list);
    const [removed] = result.splice(startIndex, 1);
    result.splice(endIndex, 0, removed);
    return result;
  };

  return (
    <DragDropContext onDragEnd={onDragEnd}>
      <StrictModeDroppable droppableId="droppable">
        {(provided, snapshot) => (
          <div
            {...provided.droppableProps}
            ref={provided.innerRef}
            style={props.getListContainerStyle(snapshot.isDraggingOver)}
          >
            {props.items.map((item, index) => (
              <Draggable shouldRespectForcePress={true} key={item.id} draggableId={item.id} index={index}>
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
