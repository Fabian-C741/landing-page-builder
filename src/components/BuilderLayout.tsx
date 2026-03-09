import React, { useState } from 'react';
import {
    DndContext,
    closestCenter,
    KeyboardSensor,
    PointerSensor,
    useSensor,
    useSensors,
    type DragEndEvent,
} from '@dnd-kit/core';
import { sortableKeyboardCoordinates } from '@dnd-kit/sortable';

import Sidebar from './Sidebar';
import Canvas from './Canvas';
import './BuilderLayout.css';

interface BlockData {
    id: string;
    type: string;
    content: string;
}

const BuilderLayout: React.FC = () => {
    const [blocks, setBlocks] = useState<BlockData[]>([]);

    const sensors = useSensors(
        useSensor(PointerSensor),
        useSensor(KeyboardSensor, {
            coordinateGetter: sortableKeyboardCoordinates,
        })
    );

    const handleDragEnd = (event: DragEndEvent) => {
        const { active, over } = event;

        if (!over) return;

        // Handle adding from sidebar to canvas
        if (active.data.current?.isSidebarItem && over.id === 'canvas-droppable') {
            const type = active.id.toString().replace('sidebar-', '');
            const newBlock: BlockData = {
                id: crypto.randomUUID(),
                type,
                content: `Default ${type} content`,
            };
            setBlocks((prev) => [...prev, newBlock]);
        }
    };

    return (
        <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
            <div className="builder-layout">
                <Sidebar />
                <Canvas blocks={blocks} />
            </div>
        </DndContext>
    );
};

export default BuilderLayout;
