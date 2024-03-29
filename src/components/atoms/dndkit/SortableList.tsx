import type { Active, UniqueIdentifier } from "@dnd-kit/core";
import {
  DndContext,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors
} from "@dnd-kit/core";
import {
  SortableContext,
  arrayMove,
  sortableKeyboardCoordinates
} from "@dnd-kit/sortable";
import type { ReactNode } from "react";
import React, { useMemo, useState } from "react";

import "./SortableList.css";

import { DragHandle, SortableItem, SortableOverlay } from "./components";

interface BaseItem {
  id: UniqueIdentifier;
}

interface Props<T extends BaseItem> {
  items: T[];
  onChange(items: T[], movedItemId: number, betweenItemIds: (number | null)[]): void;
  renderItem(item: T): ReactNode;
  containerStyles?: React.CSSProperties;
}

export function SortableList<T extends BaseItem>({
  items,
  onChange,
  renderItem,
  containerStyles,
}: Props<T>) {
  const [active, setActive] = useState<Active | null>(null);
  const activeItem = useMemo(
    () => items.find((item) => item.id === active?.id),
    [active, items]
  );
  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates
    })
  );

  return (
    <DndContext
      sensors={sensors}
      onDragStart={({ active }) => {
        setActive(active);
      }}
      onDragEnd={({ active, over }) => {
        if (over && active.id !== over?.id) {
          const activeIndex = items.findIndex(({ id }) => id === active.id);
          const overIndex = items.findIndex(({ id }) => id === over.id);
          const reorderedItems = arrayMove(items, activeIndex, overIndex);
          const betweenItemIds: (number | null)[] = []
          if (overIndex === 0) {
            betweenItemIds.push(null)
            betweenItemIds.push(reorderedItems[overIndex + 1].id as number)
          }
          else if (overIndex === reorderedItems.length - 1) {
            betweenItemIds.push(reorderedItems[overIndex - 1].id as number)
            betweenItemIds.push(null)
          }
          else {
            betweenItemIds.push(reorderedItems[overIndex - 1].id as number)
            betweenItemIds.push(reorderedItems[overIndex + 1].id as number)
          }
          console.log('reorderedItems', reorderedItems.map((item) => (item as any).name))

          onChange(reorderedItems, items[activeIndex].id as number, betweenItemIds);
        }
        setActive(null);
      }}
      onDragCancel={() => {
        setActive(null);
      }}
    >
      <SortableContext items={items}>
        <ul className="SortableList" role="application" style={containerStyles}>
          {items.map((item) => (
            <React.Fragment key={item.id}>{renderItem(item)}</React.Fragment>
          ))}
        </ul>
      </SortableContext>
      <SortableOverlay>
        {activeItem ? renderItem(activeItem) : null}
      </SortableOverlay>
    </DndContext>
  );
}

SortableList.Item = SortableItem;
SortableList.DragHandle = DragHandle;

