import { useState } from "react";
import { useAuth } from "../context/AuthContext";

function Register() {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const { register } = useAuth();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        try {
            await register(email, password);
        } catch (error) {
            setError(error.message);
        }
    };


    return (
        <div>
            <h1>Crear cuenta</h1>
            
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
                    Registrarse
                </button>

                {error && <p>{error}</p>}
            </form>
        </div>
    );
}

export default Register;