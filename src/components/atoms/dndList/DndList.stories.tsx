import React, { useState } from 'react';
import { Meta, StoryFn } from '@storybook/react';
import { DndList, DndListProps } from './DndList';

export default {
  title: 'Atoms/DndList',
  component: DndList,
  parameters: {
    layout: 'centered',
  },
  argTypes: {
    items: { control: { disable: true } },
  },
  args: {
    items: [
      { id: "1", content: <div className="bg-gray-100 p-2">Item 1</div> },
      { id: "2", content: <div className="bg-gray-100 p-2">Item 2</div> },
      { id: "3", content: <div className="bg-gray-100 p-2">Item 3</div> },
    ],
  },
} as Meta;

const Template: StoryFn<DndListProps> = (args) => {
  const [items, setItems] = useState(args.items);

  return <DndList {...args} items={items} setItems={setItems} />;
};

export const Primary = Template.bind({});
Primary.args = {
  getListContainerStyle: (isDraggingOver: boolean) => ({
    background: isDraggingOver ? "lightblue" : "lightgrey",
  }),
  getListItemStyle: (isDragging: boolean) => ({
    background: isDragging ? "lightgreen" : "grey",
    border: isDragging ? "1px dashed black" : "1px solid black",
  }),
};
