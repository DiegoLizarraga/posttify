import { useState } from 'react';
import { useNavigate } from 'react-router';
import { useUser } from '../context/UserContext';

const Login = () => {
    const navigate = useNavigate();
    const { login } = useUser();
    const [username, setUsername] = useState('');
    const [mode, setMode] = useState('login');
    const [form, setForm] = useState({ name: '', lastname: '', email: '', password: '' });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleLogin = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        try {
            const res = await fetch(`http://localhost:8000/users/search?username=${username}`);
            if (!res.ok) {
                setError('Usuario no encontrado.');
                setMode('notfound');
                return;
            }
            const user = await res.json();
            login(user);
            navigate('/');
        } catch {
            setError('Error de conexión.');
        } finally {
            setLoading(false);
        }
    };

    const handleRegister = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        try {
            const res = await fetch('http://localhost:8000/users/', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ username, ...form }),
            });
            if (!res.ok) {
                setError('Error al crear la cuenta.');
                return;
            }
            const user = await res.json();
            login(user);
            navigate('/');
        } catch {
            setError('Error de conexión.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex flex-col items-center justify-center h-screen bg-white max-w-sm mx-auto px-8">
            <h1 className="text-4xl font-bold tracking-tight mb-1">posttify</h1>
            <p className="text-gray-400 text-sm mb-10">Comparte tus momentos</p>

            {(mode === 'login' || mode === 'notfound') && (
                <form onSubmit={handleLogin} className="w-full flex flex-col gap-3">
                    <input
                        className="border border-gray-200 rounded-lg px-4 py-3 text-sm outline-none focus:border-gray-400 bg-gray-50"
                        placeholder="Nombre de usuario"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        autoFocus
                    />
                    {error && <p className="text-red-400 text-xs">{error}</p>}
                    <button
                        type="submit"
                        disabled={loading || !username.trim()}
                        className="bg-blue-500 text-white font-semibold py-3 rounded-lg text-sm disabled:opacity-50"
                    >
                        {loading ? 'Buscando...' : 'Entrar'}
                    </button>
                </form>
            )}

            <div className="flex items-center gap-3 my-6 w-full">
                <div className="flex-1 h-px bg-gray-200" />
                <span className="text-gray-400 text-xs">o</span>
                <div className="flex-1 h-px bg-gray-200" />
            </div>

            {mode !== 'register' && (
                <button
                    onClick={() => { setMode('register'); setError(''); }}
                    className="text-blue-500 text-sm font-semibold"
                >
                    Crear nueva cuenta
                </button>
            )}

            {mode === 'register' && (
                <form onSubmit={handleRegister} className="w-full flex flex-col gap-3">
                    <input
                        className="border border-gray-200 rounded-lg px-4 py-3 text-sm outline-none focus:border-gray-400 bg-gray-50"
                        placeholder="Nombre de usuario"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                    />
                    <input
                        className="border border-gray-200 rounded-lg px-4 py-3 text-sm outline-none focus:border-gray-400 bg-gray-50"
                        placeholder="Nombre"
                        value={form.name}
                        onChange={(e) => setForm(f => ({ ...f, name: e.target.value }))}
                    />
                    <input
                        className="border border-gray-200 rounded-lg px-4 py-3 text-sm outline-none focus:border-gray-400 bg-gray-50"
                        placeholder="Apellido"
                        value={form.lastname}
                        onChange={(e) => setForm(f => ({ ...f, lastname: e.target.value }))}
                    />
                    <input
                        className="border border-gray-200 rounded-lg px-4 py-3 text-sm outline-none focus:border-gray-400 bg-gray-50"
                        placeholder="Email"
                        type="email"
                        value={form.email}
                        onChange={(e) => setForm(f => ({ ...f, email: e.target.value }))}
                    />
                    <input
                        className="border border-gray-200 rounded-lg px-4 py-3 text-sm outline-none focus:border-gray-400 bg-gray-50"
                        placeholder="Password"
                        type="password"
                        value={form.password}
                        onChange={(e) => setForm(f => ({ ...f, password: e.target.value }))}
                    />
                    {error && <p className="text-red-400 text-xs">{error}</p>}
                    <button
                        type="submit"
                        disabled={loading}
                        className="bg-blue-500 text-white font-semibold py-3 rounded-lg text-sm disabled:opacity-50"
                    >
                        {loading ? 'Creando...' : 'Crear cuenta'}
                    </button>
                    <button
                        type="button"
                        onClick={() => { setMode('login'); setError(''); }}
                        className="text-gray-400 text-sm"
                    >
                        Ya tengo cuenta
                    </button>
                </form>
            )}
        </div>
    );
};

export default Login;
