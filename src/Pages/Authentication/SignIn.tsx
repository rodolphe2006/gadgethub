import Input from "../../compnents/input/Input";
import { FaGoogle } from "react-icons/fa6";
type SignInProps = {
  onLogin: () => void;
};
const fields = ["name", "mail", "tel", "password"] as const;
function SignIn({ onLogin }: SignInProps) {
  return (
    <div className="auth-content">
      <div className="head">
        <h1> Créer un compte </h1>
        <p>Créez votre compte et commandez vos produits en toute simplicité.</p>
      </div>
      <form action="">
        {fields.map((i, key) => (
          <Input key={key} type={i} />
        ))}

        <button>Créer un compte </button>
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
