import React from 'react';
import { useDroppable } from '@dnd-kit/core';
import DraggableBlock from './DraggableBlock';

interface CanvasProps {
    blocks: { id: string; type: string; content: string }[];
}

const Canvas: React.FC<CanvasProps> = ({ blocks }) => {
    const { setNodeRef } = useDroppable({
        id: 'canvas-droppable',
    });

    return (
        <div className="canvas-area">
            <div className="canvas-header">
                <h2>Canvas Workspace</h2>
                <p>Drag and drop components here</p>
            </div>
            <div ref={setNodeRef} className="canvas-dropzone">
                {blocks.length === 0 ? (
                    <div className="empty-state">
                        <p>Drop your first element here</p>
                    </div>
                ) : (
                    blocks.map((block) => (
                        <DraggableBlock key={block.id} id={block.id} type={block.type}>
                            {block.content}
                        </DraggableBlock>
                    ))
                )}
            </div>
        </div>
    );
};

export default Canvas;
