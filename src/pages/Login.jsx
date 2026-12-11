import { useState } from "react";
import { useAuth } from "../context/AuthContext";

function Login() {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    const { login } = useAuth();
    
    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        try {
            await login(email, password);
        } catch (error) {
            setError(error.message);
    }
};

    return (
    <div>
        <h1>Iniciar sesión</h1>

        <form onSubmit={handleSubmit}>
            <label>
                Email
                <input
                    type="email"
                     value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />
            </label>
            <label>
                Contraseña
                <input
                     type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                />
            </label>
            <button type="submit">
                Iniciar sesión
            </button>
            {error && <p>{error}</p>}
        </form>
    </div>
);
}

export default Login;