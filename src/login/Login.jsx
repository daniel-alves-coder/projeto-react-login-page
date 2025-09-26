import './Login.css'
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Login = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();

    const usuarios = [
        { email: "teste@exemplo.com", senha: "123456" },
        { email: "daniel@teste.com", senha: "abc123" }
    ];

    function handleSubmit(e) {
        e.preventDefault();

        const usuarioValido = usuarios.find(
            (u) => u.email === email && u.senha === password
        );

        if (usuarioValido) {
            alert("Usuário Logado com sucesso!");
            navigate("/home");
        } else {
            alert("Usuário inválido!");
        }
    }

    return (
        <div className="login-page">
            <div className="login-container">
                <div className="left-container">
                    <div className="titulo-principal"><h1>Sign in to Developer</h1></div>
                    <div className="icon-social-media">
                        <i class="fa-brands fa-facebook-f"></i>
                        <i class="fa-brands fa-google"></i>
                        <i class="fa-brands fa-linkedin-in"></i>
                    </div>
                    <div className="form-container">
                        <p>Or use your account:</p>
                        <form onSubmit={handleSubmit}>
                            <div className="form-group">
                                <input type="email" name="email" placeholder="E-mail" value={email} onChange={(e) => setEmail(e.target.value)} required />
                            </div>
                            <div className="form-group">
                                <input type="password" name="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required />
                            </div>
                            <div className="submit-group">
                                <a href="#">Forgot your password?</a>
                                <button type="submit">Sign in</button>
                            </div>
                        </form>
                    </div>
                </div>

                <div className="right-container">
                    <h1>Hello, Friend!</h1>
                    <p>Enter your personal details and start your journey with us</p>
                    <button>Sign up</button>
                </div>
            </div>
        </div>
    );
};

export default Login;
