
import { useState } from "react";
import { loginWithEmail } from "./authService";

const LoginForm = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);
        setLoading(true);

        try {
            await loginWithEmail(email, password);
        } catch (err: unknown) {
            if (err instanceof Error) {
                setError(err.message);
            } else {
                setError("Tuntematon virhe");
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            <h2>Kirjaudu ASTRAALIIN</h2>

            <div>
                <label htmlFor="email">Sähköposti</label>
                <input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />
            </div>

            <div>
                <label htmlFor="password">Salasana</label>
                <input
                    id="password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                />
            </div>

            {error && <p className="login-error">{error}</p>}

            <button
                type="submit"
                className="button button-primary"
                disabled={loading}
            >
                {loading ? "Kirjaudutaan..." : "Kirjaudu"}
            </button>
        </form>
    );
};

export default LoginForm;
