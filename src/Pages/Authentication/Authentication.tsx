import "./auth.css";
import "../../animation/animatedbg.css";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import Login from "./Login";
import SignIn from "./SignIn";
import ForgotPassword from "./ForgotPassword";
import useAuth from "../../hooks/useAuth";

type AuthPage = "login" | "signin" | "forgotPassword";

const authPageIndex: Record<AuthPage, number> = {
  login: 0,
  signin: 1,
  forgotPassword: 2,
};

function Authentication() {
  const [authPage, setAuthPage] = useState<AuthPage>("login");
  const navigate = useNavigate();
  const { user, loading } = useAuth();

  // Authenticated users should never remain on the authentication screens.
  useEffect(() => {
    if (!loading && user) {
      navigate("/", { replace: true });
    }
  }, [loading, navigate, user]);

  // Avoid flashing the forms while Firebase restores the current session.
  if (loading || user) {
    return null;
  }

  return (
    <main className="Auth aurora-bg">
      <section className="Auth-container">
        <div
          className="auth-scroll"
          style={{
            transform: `translateX(-${authPageIndex[authPage] * 100}%)`,
          }}
        >
          <Login
            onCreateAccount={() => setAuthPage("signin")}
            onForgotPassword={() => setAuthPage("forgotPassword")}
          />
          <SignIn onLogin={() => setAuthPage("login")} />
          <ForgotPassword onBack={() => setAuthPage("login")} />
        </div>
      </section>
    </main>
  );
}

export default Authentication;
