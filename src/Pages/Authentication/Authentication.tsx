import "./auth.css";
import "../../animation/animatedbg.css";
import { useState } from "react";

import Login from "./Login";
import SignIn from "./SignIn";
import ForgotPassword from "./ForgotPassword";

type AuthPage = "login" | "signin" | "forgotPassword";

const authPageIndex: Record<AuthPage, number> = {
  login: 0,
  signin: 1,
  forgotPassword: 2,
};

function Authentication() {
  const [authPage, setAuthPage] = useState<AuthPage>("login");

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
