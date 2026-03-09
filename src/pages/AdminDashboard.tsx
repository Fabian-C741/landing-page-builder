import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Save, LogOut, FileText, Image, Layout } from 'lucide-react';
import './Admin.css';

export default function AdminDashboard() {
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState('inicio');

    const handleLogout = () => {
        localStorage.removeItem('isAdmin');
        navigate('/login');
    };

    return (
        <div className="admin-layout">
            {/* Sidebar Privado */}
            <aside className="admin-sidebar">
                <div className="admin-logo">AdminPanel</div>
                <nav className="admin-menu">
                    <button
                        className={`menu-btn ${activeTab === 'inicio' ? 'active' : ''}`}
                        onClick={() => setActiveTab('inicio')}
                    >
                        <Layout size={20} /> Página de Inicio
                    </button>
                    <button
                        className={`menu-btn ${activeTab === 'textos' ? 'active' : ''}`}
                        onClick={() => setActiveTab('textos')}
                    >
                        <FileText size={20} /> Textos y Contenido
                    </button>
                    <button
                        className={`menu-btn ${activeTab === 'media' ? 'active' : ''}`}
                        onClick={() => setActiveTab('media')}
                    >
                        <Image size={20} /> Imágenes
                    </button>
                </nav>

                <button onClick={handleLogout} className="logout-btn">
                    <LogOut size={20} /> Cerrar Sesión
                </button>
            </aside>

            {/* Contenido Principal */}
            <main className="admin-content">
                <header className="admin-header">
                    <h2>Editando: {activeTab.charAt(0).toUpperCase() + activeTab.slice(1)}</h2>
                    <button className="save-btn">
                        <Save size={20} /> Guardar Cambios
                    </button>
                </header>

                <section className="admin-canvas glass-panel">
                    {activeTab === 'inicio' && (
                        <div className="editor-section">
                            <h3>Configuración Principal</h3>
                            <div className="form-group">
                                <label>Título Principal de la Landing:</label>
                                <input type="text" defaultValue="Crea algo increíble con nuestra plataforma." />
                            </div>
                            <div className="form-group">
                                <label>Subtítulo / Descripción:</label>
                                <textarea rows={4} defaultValue="Una landing page elegante, moderna y lista para escalar. Administra tu contenido fácilmente desde el panel de control."></textarea>
                            </div>
                            <div className="form-group">
                                <label>Texto del Botón:</label>
                                <input type="text" defaultValue="Comenzar Ahora" />
                            </div>
                        </div>
                    )}

                    {activeTab === 'textos' && (
                        <div className="editor-section">
                            <h3>Configuración de Características (Features)</h3>
                            <p>Esta sección es reutilizable. Modificando esto cambiarás las tarjetas de la página pública.</p>
                            {/* Aquí se pondrían inputs reales, esto es simulado */}
                            <div className="mockup-cards">
                                Recuadro de edición de tarjetas...
                            </div>
                        </div>
                    )}

                    {activeTab === 'media' && (
                        <div className="editor-section">
                            <h3>Sube tus Imágenes</h3>
                            <div className="upload-box">
                                <p>Arrastra tu imagen principal aquí o haz clic para subir</p>
                            </div>
                        </div>
                    )}
                </section>
            </main>
        </div>
    );
}
