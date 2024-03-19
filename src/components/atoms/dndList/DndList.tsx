import React, { useState } from 'react';
import { DragDropContext, Droppable, Draggable, DropResult } from "react-beautiful-dnd";

export interface DndListProps {
  items: { id: string, content: React.ReactNode }[];
  setItems: React.Dispatch<React.SetStateAction<{ id: string; content: React.ReactNode; }[]>>;
  getListItemStyle: (isDragging: boolean) => React.CSSProperties;
  getListContainerStyle: (isDraggingOver: boolean) => React.CSSProperties;
}

export function DndList(props: DndListProps) {

  const [items, setItems] = useState(props.items);

  const onDragEnd = (result: DropResult) => {
    if (!result.destination) {
      return;
    }

    const reorderedItems = reorder(
      items,
      result.source.index,
      result.destination.index
    );

    // Update the items order
    setItems(reorderedItems);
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
      <Droppable droppableId="droppable">
        {(provided, snapshot) => (
          <div
            {...provided.droppableProps}
            ref={provided.innerRef}
            style={props.getListContainerStyle(snapshot.isDraggingOver)}
          >
            {items.map((item, index) => (
              <Draggable key={item.id} draggableId={item.id} index={index}>
                {(provided, snapshot) => (
                  <div
                    ref={provided.innerRef}
                    {...provided.draggableProps}
                    {...provided.dragHandleProps}
                    style={{
                      ...provided.draggableProps.style,
                      ...props.getListItemStyle(snapshot.isDragging)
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
      </Droppable>
    </DragDropContext>
  );
}
