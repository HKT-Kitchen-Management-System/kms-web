'use client'

export interface MenuPreviewProps {
    order: Order
    event: Event
    customer: Customer
    menu: MenuWithItems
  }

export default function Task({ task: { id, title, state }, onArchiveTask, onPinTask }) {
    return (
      <div className="list-item">
        <label htmlFor="title" aria-label={title}>
          <input type="text" value={title} readOnly={true} name="title" />
        </label>
      </div>
    );
}