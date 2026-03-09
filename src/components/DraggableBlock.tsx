import React from 'react';

interface DraggableBlockProps {
    id: string;
    type: string;
    children: React.ReactNode;
}

const DraggableBlock: React.FC<DraggableBlockProps> = ({ id, type, children }) => {
    return (
        <div className="canvas-block" id={id}>
            <div className="block-toolbar">
                <span className="block-type">{type}</span>
            </div>
            <div className="block-content">{children}</div>
        </div>
    );
};

export default DraggableBlock;
