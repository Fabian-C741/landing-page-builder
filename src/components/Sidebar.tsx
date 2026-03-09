import React from 'react';
import SidebarItem from './SidebarItem';
import { FaFont, FaImage, FaSquare, FaColumns } from 'react-icons/fa';

const components = [
    { id: 'sidebar-text', type: 'Text', icon: <FaFont /> },
    { id: 'sidebar-image', type: 'Image', icon: <FaImage /> },
    { id: 'sidebar-button', type: 'Button', icon: <FaSquare /> },
    { id: 'sidebar-columns', type: 'Columns', icon: <FaColumns /> },
];

const Sidebar: React.FC = () => {
    return (
        <div className="sidebar">
            <h3>Components</h3>
            <p className="sidebar-subtitle">Drag to add to canvas</p>
            <div className="sidebar-items">
                {components.map((comp) => (
                    <SidebarItem key={comp.id} id={comp.id} type={comp.type} icon={comp.icon} />
                ))}
            </div>
        </div>
    );
};

export default Sidebar;
