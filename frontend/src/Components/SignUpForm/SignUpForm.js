import CloseEye from "../../Assets/Input_Password_Eye_Close.svg";
import OpenEye from "../../Assets/Input_Password_Eye_Open.svg";
import api from "../../services/api";
import { useMyContext } from "../../Hooks/useMyContext";
export const SignUpForm = () => {
  const {
    navigate,
    firstStepFinished,
    setFirstStepFinished,
    secondStepFinished,
    setSecondStepFinished,
    setAllErrorMessagesVoid,

    form,
    setForm,
    errorMessageName,
    setErrorMessageName,
    errorMessageEmail,
    setErrorMessageEmail,
    errorMessagePassword,
    setErrorMessagePassword,
    showPassword,
    setShowPassword,
    showConfirmPassword,
    setShowConfirmPassword,
  } = useMyContext();

  const handleInput = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    if (e.target.name === "name") setErrorMessageName("");
    if (e.target.name === "email") setErrorMessageEmail("");
    if (e.target.name === "password" || e.target.name === "confirmPassword")
      setErrorMessagePassword("");
  };

  const handleSubmitForm = (e) => {
    e.preventDefault();
    const normalName = form.name
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");
    console.log(normalName);
    if (!form.name) {
      setErrorMessageName("Preencha todos os campos!");
      return;
    }

    if (/[^a-zA-Zãéõ ]/.test(form.name)) {
      setErrorMessageName("Insira um nome válido!");
      return;
    }

    if (!form.email) {
      setErrorMessageEmail("Preencha todos os campos!");
      return;
    }

    if (!firstStepFinished) {
      setFirstStepFinished(true);
      setForm({ ...form, password: "", confirmPassword: "" });
      setAllErrorMessagesVoid();
    }
  };

  const handleSubmitFormFinal = async (e) => {
    e.preventDefault();

    try {
      await api.post("/user", { ...form });
      setForm({});
      setShowPassword(false);
      setShowConfirmPassword(false);
      setAllErrorMessagesVoid();
    } catch (error) {
      const message =
        error.response?.data?.message || "Não foi possível concluir o cadastro.";
      if (error.response?.data?.id === "email") {
        setErrorMessageEmail(message);
      } else {
        setErrorMessagePassword(message);
      }
      return;
    }

    if (firstStepFinished && !secondStepFinished) {
      setSecondStepFinished(true);
    }
  };

  return (
    <form
      className="signup-form"
      onSubmit={!firstStepFinished ? handleSubmitForm : handleSubmitFormFinal}
    >
      <div className="boxes box-1">
        <label htmlFor={!firstStepFinished ? "name" : "password"}>
          {!firstStepFinished ? "Nome*" : "Senha*"}
        </label>
        <div className="container-input-signup">
          <input
            className={` ${
              errorMessageName || errorMessagePassword
                ? "input-nome input-error "
                : "input-nome"
            }`}
            placeholder={
              !firstStepFinished ? "Digite seu nome" : "Digite sua senha"
            }
            type={
              !firstStepFinished ? "text" : !showPassword ? "password" : "text"
            }
            name={!firstStepFinished ? "name" : "password"}
            id={!firstStepFinished ? "name" : "password"}
            onChange={handleInput}
            value={!firstStepFinished ? form.name : form.password}
          ></input>
          {firstStepFinished && (
            <img
              alt=""
              className="show-psswd-icon1"
              src={!showPassword ? CloseEye : OpenEye}
              onClick={() => setShowPassword(!showPassword)}
            />
          )}
        </div>
        <div className="error-box">
          <span className="erro-message">
            {errorMessageName || errorMessagePassword}
          </span>
        </div>
      </div>

      <div className="boxes box-2">
        <label htmlFor={!firstStepFinished ? "email" : "confirmPassword"}>
          {!firstStepFinished ? "E-mail*" : "Repita a senha*"}
        </label>
        <div className="container-input-signup">
          <input
            className={` ${
              errorMessageEmail || errorMessagePassword
                ? "input-email input-error "
                : "input-email"
            }`}
            placeholder={
              !firstStepFinished ? "Digite seu e-mail" : "Repita a senha"
            }
            type={
              !firstStepFinished
                ? "email"
                : !showConfirmPassword
                ? "password"
                : "text"
            }
            name={!firstStepFinished ? "email" : "confirmPassword"}
            id={!firstStepFinished ? "email" : "confirmPassword"}
            onChange={handleInput}
            value={!firstStepFinished ? form.email : form.confirmPassword}
          ></input>
          {firstStepFinished && (
            <img
              alt=""
              className="show-psswd-icon2"
              src={!showConfirmPassword ? CloseEye : OpenEye}
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
            />
          )}
        </div>
        <div className="error-box">
          <span className="erro-message">
            {errorMessageEmail || errorMessagePassword}
          </span>
        </div>
      </div>

      <div className="container-form-button">
        <button className="signup-button">
          {!firstStepFinished ? "Continuar" : "Finalizar cadastro"}
        </button>
      </div>
      <div className="container-span-redirect">
        <span>
          Já possui uma conta? Faça seu{" "}
          <span
            className="span-login"
            onClick={() => {
              setForm({});
              setAllErrorMessagesVoid();
              setFirstStepFinished(false)
              navigate("/");
            }}
          >
            {" "}
            Login
          </span>
        </span>
      </div>
    </form>
  );
};
