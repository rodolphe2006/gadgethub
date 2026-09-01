import { FaArrowLeft } from "react-icons/fa6";
import Input from "../../compnents/input/Input";
type ForgotPasswordProps = {
  onBack: () => void;
};
const fields = ["mail"] as const;
function ForgotPassword({ onBack }: ForgotPasswordProps) {
  return (
    <div className="auth-content">
      <div className="head">
        <h1> Mot de passe oublié ? </h1>
        <p>Entrez votre email pour recevoir un lien de réinitialisation.</p>
      </div>
      <form action="">
        {fields.map((i, key) => (
          <Input key={key} type={i} />
        ))}
        <button> Envoyer le lien </button>
      </form>

      <button onClick={onBack} className="back">
        <FaArrowLeft />
      </button>
    </div>
  );
}

export default ForgotPassword;
