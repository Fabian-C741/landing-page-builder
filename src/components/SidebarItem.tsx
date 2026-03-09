import React from 'react';
import { useDraggable } from '@dnd-kit/core';

interface SidebarItemProps {
    id: string;
    type: string;
    icon: React.ReactNode;
}

const SidebarItem: React.FC<SidebarItemProps> = ({ id, type, icon }) => {
    const { attributes, listeners, setNodeRef, isDragging } = useDraggable({
        id: id,
        data: {
            type: type,
            isSidebarItem: true,
        },
    });

    const style = {
        opacity: isDragging ? 0.5 : 1,
        transform: isDragging ? 'scale(1.05)' : 'scale(1)',
    };

    return (
        <div
            ref={setNodeRef}
            style={style}
            {...listeners}
            {...attributes}
            className={`sidebar-item ${isDragging ? 'dragging' : ''}`}
        >
            <span className="sidebar-item-icon">{icon}</span>
            <span className="sidebar-item-text">{type}</span>
        </div>
    );
};

export default SidebarItem;
