import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Lock, Mail } from 'lucide-react';
import './Login.css';

export default function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        // Simulación simple de seguridad para demostración:
        if (email === 'admin@demo.com' && password === 'admin123') {
            localStorage.setItem('isAdmin', 'true');
            navigate('/admin');
        } else {
            setError('Credenciales inválidas. Usa admin@demo.com / admin123');
        }
    };

    return (
        <div className="login-container">
            <div className="login-box glass-panel">
                <h2>Panel de Administración</h2>
                <p>Inicia sesión para editar tu página.</p>

                {error && <div className="error-alert">{error}</div>}

                <form onSubmit={handleLogin}>
                    <div className="input-group">
                        <Mail size={20} className="input-icon" />
                        <input
                            type="email"
                            placeholder="Correo electrónico"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </div>
                    <div className="input-group">
                        <Lock size={20} className="input-icon" />
                        <input
                            type="password"
                            placeholder="Contraseña"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                    </div>
                    <button type="submit" className="login-submit-btn">
                        Ingresar
                    </button>
                </form>
            </div>
        </div>
    );
}
