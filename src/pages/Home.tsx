import { Link } from 'react-router-dom';
import { ArrowRight, Code, Shield, Zap } from 'lucide-react';
import './Home.css';

export default function Home() {
    return (
        <div className="landing-page">
            <header className="navbar">
                <div className="logo">MyPlatform</div>
                <nav>
                    <Link to="/login" className="login-btn">Acceder</Link>
                </nav>
            </header>

            <main>
                <section className="hero">
                    <div className="hero-content">
                        <h1>Crea algo increíble con nuestra plataforma.</h1>
                        <p>
                            Una landing page elegante, moderna y lista para escalar.
                            Administra tu contenido fácilmente desde el panel de control.
                        </p>
                        <button className="cta-btn">
                            Comenzar Ahora <ArrowRight size={20} />
                        </button>
                    </div>
                    <div className="hero-image">
                        <div className="glass-panel">
                            <div className="mockup-content"></div>
                        </div>
                    </div>
                </section>

                <section className="features">
                    <div className="feature-card">
                        <Zap className="feature-icon" size={40} />
                        <h3>Rápido y Optimizado</h3>
                        <p>Construido con React y Vite para un rendimiento inigualable.</p>
                    </div>
                    <div className="feature-card">
                        <Shield className="feature-icon" size={40} />
                        <h3>Seguro por Defecto</h3>
                        <p>Protección contra vulnerabilidades comunes con las mejores prácticas.</p>
                    </div>
                    <div className="feature-card">
                        <Code className="feature-icon" size={40} />
                        <h3>Código Reutilizable</h3>
                        <p>Componentes limpios y fáciles de adaptar para futuras secciones.</p>
                    </div>
                </section>
            </main>

            <footer>
                <p>&copy; 2026 MyPlatform. Todos los derechos reservados.</p>
            </footer>
        </div>
    );
}
