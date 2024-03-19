import React, { useState } from 'react';
import { Meta, Story } from '@storybook/react';
import { DndItem, DndList, DndListProps } from './DndList';

export default {
  title: 'Atoms/DndList',
  component: DndList,
  parameters: {
    layout: 'centered',
  },
  argTypes: {
    items: { control: { disable: true } },
  },
} as Meta;

const Template: Story = (args) => {
  const [items, setItems] = useState<DndItem[]>(args.items as DndItem[])

  return (
    <DndList
      {...args}
      items={items}
      setItems={setItems}
      getListItemStyle={(isDragging: boolean) => ({
        background: isDragging ? "lightgreen" : "grey",
        border: isDragging ? "1px dashed black" : "1px solid black",
        // position: 'static',
      })}
      getListContainerStyle={(isDraggingOver: boolean) => ({
        background: isDraggingOver ? "lightblue" : "lightgrey",
      })}
    >
      {args.items.map((item: any, index: number) => (
        <div key={`${item.id} ${index}`} className="bg-gray-100 p-2">
          {item.content}
        </div>
      ))}
    </DndList>
  );
};

export const Primary = Template.bind({});
Primary.args = {
  items: [
    { id: "1", content: "Item 1" },
    { id: "2", content: "Item 2" },
    { id: "3", content: "Item 3" },
  ],
};
