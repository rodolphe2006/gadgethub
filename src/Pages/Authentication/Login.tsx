import Input from "../../compnents/input/Input";
import { FaGoogle } from "react-icons/fa6";
type LoginProps = {
  onCreateAccount: () => void;
  onForgotPassword: () => void;
};
const fields = ["password", "mail"] as const;
function Login({ onCreateAccount, onForgotPassword }: LoginProps) {
  return (
    <div className="auth-content Login">
      <div className="auth-content">
        <div className="head">
          <h1> Se connecter </h1>
          <p> Connectez-vous à votre compte </p>
        </div>
        <form action="">
          {fields.map((i, key) => (
            <Input key={key} type={i} />
          ))}
          <button> Se connecter </button>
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
