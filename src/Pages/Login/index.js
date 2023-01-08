import { LoginForm } from "../../Components/LoginForm/LoginForm";
import "./styles.css";

export const Login = () => {
  return (
    <main className="container-login">
      <div className="container-login-left"></div>
      <div className="container-right">
        <div className="container-form-title">
          <h1>Faça seu Login!</h1>
        </div>
        <LoginForm />
      </div>
    </main>
  );
};
