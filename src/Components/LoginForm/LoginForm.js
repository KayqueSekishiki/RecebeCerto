import CloseEye from "../../Assets/Input_Password_Eye_Close.svg";
import OpenEye from "../../Assets/Input_Password_Eye_Open.svg";
import api from "../../services/api";
import { setItem } from "../../Utils/storage";
import { useMyContext } from "../../Hooks/useMyContext";

export const LoginForm = () => {
  const {
    navigate,
    form,
    setForm,
    showPassword,
    setShowPassword,
    setUserPassword,
    errorMessageEmail,
    setErrorMessageEmail,
    errorMessagePassword,
    setErrorMessagePassword,
    setAllErrorMessagesVoid,
  } = useMyContext();

  const handleChangeInput = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    if (e.target.name === "email") setErrorMessageEmail("");
    if (e.target.name === "password") setErrorMessagePassword("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setUserPassword(form.password);
      const { data } = await api.post("/login", { ...form });
      setItem("token", data.token);
      navigate("/home");
      setAllErrorMessagesVoid();
      setForm({});
      setShowPassword(false);
    } catch (error) {
      setErrorMessagePassword(error.message);

      if (
        error.response.data.id === "email" ||
        error.response.data.id === "global"
      ) {
        setErrorMessagePassword(error.response.data.message);
      }

      if (
        error.response.data.id === "password" ||
        error.response.data.id === "global"
      ) {
        setErrorMessagePassword(error.response.data.message);
      }

      return;
    }
  };

  return (
    <form className="signup-form" onSubmit={handleSubmit}>
      <div className="boxes box-1">
        <label htmlFor="email">E-mail</label>
        <input
          className={` ${
            errorMessageEmail
              ? "input-form-email input-error "
              : "input-form-email"
          }`}
          placeholder="Digite seu e-mail"
          type="email"
          name="email"
          id="email"
          onChange={handleChangeInput}
          value={form.email || ""}
        ></input>
        <div className="error-box">
          <span className="erro-message">{errorMessageEmail}</span>
        </div>
      </div>

      <div className="boxes box-2">
        <label htmlFor="password">Senha</label>
        <div className="container-input">
          <input
            className={` ${
              errorMessagePassword
                ? "input-form-password input-error "
                : "input-form-password"
            }`}
            placeholder="Digite sua senha"
            type={!showPassword ? "password" : "text"}
            name="password"
            id="password"
            onChange={handleChangeInput}
            value={form.password || ""}
          ></input>
          <img
            className="show-psswd-icon"
            src={!showPassword ? CloseEye : OpenEye}
            alt="icone de mostrar senha"
            onClick={() => setShowPassword(!showPassword)}
          />
        </div>
        <div className="error-box">
          <span className="erro-message">{errorMessagePassword}</span>
        </div>
        <div className="span-forgot-password">
          <span>Esqueceu a senha?</span>
        </div>
      </div>

      <div className="container-form-button">
        <button className="signup-button">Entrar</button>
      </div>
      <div className="container-span-redirect-login">
        <span>
          Ainda não possui uma conta?{" "}
          <span
            className="span-login"
            onClick={() => {
              setForm({});
              setAllErrorMessagesVoid();
              navigate("/signup");
            }}
          >
            Cadastre-se
          </span>
        </span>
      </div>
    </form>
  );
};
