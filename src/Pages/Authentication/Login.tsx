import { useState } from "react";
import Input from "../../compnents/input/Input";
import { FaGoogle } from "react-icons/fa6";
import { handleLoginSubmit } from "../../utils/handleLoginSubmit.ts";

type LoginProps = {
  onCreateAccount: () => void;
  onForgotPassword: () => void;
};

const fields = ["mail", "password"] as const;

function Login({ onCreateAccount, onForgotPassword }: LoginProps) {
  const [form, setForm] = useState({ email: "", password: "" });

  async function handleRegisterUser(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    await handleLoginSubmit(form, (message) => alert(message));
  }

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  return (
    <div className="auth-content Login">
      <div className="auth-content">
        <div className="head">
          <h1> Se connecter </h1>
          <p> Connectez-vous à votre compte </p>
        </div>
        <form onSubmit={handleRegisterUser}>
          {fields.map((field, key) => (
            <Input
              key={key}
              type={field}
              name={field === "mail" ? "email" : "password"}
              value={field === "mail" ? form.email : form.password}
              onChange={handleChange}
            />
          ))}
          <button type="submit"> Se connecter </button>
        </form>
        <button onClick={onForgotPassword} className="forgot-password">
          Mot de passe oublié ?{" "}
        </button>

        <button className="google-btn">
          <FaGoogle className="google-icon" />
          Continuer avec Google
        </button>
        <div>
          {" "}
          <p className="create">
            Pas encore de compte ?{" "}
            <button onClick={onCreateAccount}> Créer un compte </button>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;
