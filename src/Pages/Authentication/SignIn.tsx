import { useState } from "react";
import Input from "../../compnents/input/Input";
import { FaGoogle } from "react-icons/fa6";
import { handleRegisterSubmit } from "../../utils/handleRegisterSubmit.ts";

type SignInProps = {
  onLogin: () => void;
};

const fields = ["name", "mail", "tel", "password"] as const;

function SignIn({ onLogin }: SignInProps) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
  });

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  async function handleRegisterUser(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const ok = await handleRegisterSubmit(form, (message) => alert(message));

    if (ok) {
      onLogin();
    }
  }

  return (
    <div className="auth-content">
      <div className="head">
        <h1> Créer un compte </h1>
        <p>Créez votre compte et commandez vos produits en toute simplicité.</p>
      </div>
      <form onSubmit={handleRegisterUser}>
        {fields.map((field, key) => (
          <Input
            key={key}
            type={field}
            name={
              field === "mail" ? "email" : field === "tel" ? "phone" : field
            }
            value={
              field === "name"
                ? form.name
                : field === "mail"
                  ? form.email
                  : field === "tel"
                    ? form.phone
                    : form.password
            }
            onChange={handleChange}
          />
        ))}

        <button type="submit">Créer un compte </button>
      </form>

      <button className="google-btn">
        <FaGoogle className="google-icon" />
        Continuer avec Google
      </button>

      <p className="create">
        Déjà un compte ? <button onClick={onLogin}> Se connecter </button>
      </p>
    </div>
  );
}

export default SignIn;
