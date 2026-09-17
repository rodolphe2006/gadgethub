import { useState } from "react";
import { FaArrowLeft } from "react-icons/fa6";
import Input from "../../compnents/input/Input";
import { handleForgotPasswordSubmit } from "../../utils/handleForgotPasswordSubmit";

type ForgotPasswordProps = {
  onBack: () => void;
};

const fields = ["mail"] as const;

function ForgotPassword({ onBack }: ForgotPasswordProps) {
  const [form, setForm] = useState({ email: "" });

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    await handleForgotPasswordSubmit(form, (message) => alert(message));
  }

  return (
    <div className="auth-content">
      <div className="head">
        <h1> Mot de passe oublié ? </h1>
        <p>Entrez votre email pour recevoir un lien de réinitialisation.</p>
      </div>
      <form onSubmit={handleSubmit}>
        {fields.map((field, key) => (
          <Input
            key={key}
            type={field}
            name="email"
            value={form.email}
            onChange={handleChange}
          />
        ))}
        <button type="submit"> Envoyer le lien </button>
      </form>

      <button onClick={onBack} className="back">
        <FaArrowLeft />
      </button>
    </div>
  );
}

export default ForgotPassword;
