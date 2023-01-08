import { useEffect } from "react";
import CloseEye from "../../../Assets/Input_Password_Eye_Close.svg";
import OpenEye from "../../../Assets/Input_Password_Eye_Open.svg";
import Close from "../../../Assets/Modal_Close.svg";
import { useMyContext } from "../../../Hooks/useMyContext";
import api from "../../../services/api";

import "./styles.css";

export default function ModalEditProfile() {
  const {
    showModalEditProfile,
    setShowModalEditProfile,
    setShowModalEditProfileSuccess,
    currentUser,
    headers,
    userPassword,

    showPassword,
    setShowPassword,
    showConfirmPassword,
    setShowConfirmPassword,

    errorMessageName,
    setErrorMessageName,
    errorMessageEmail,
    setErrorMessageEmail,
    errorMessageCpf,
    setErrorMessageCpf,
    errorMessagePhone,
    setErrorMessagePhone,
    errorMessagePassword,
    setErrorMessagePassword,
    form,
    setForm,
  } = useMyContext();

  useEffect(() => {
    setForm({
      name: currentUser.name,
      email: currentUser.email,
      cpf: currentUser.cpf || "",
      phone: currentUser.phone || "",
    });
  }, [
    currentUser.cpf,
    currentUser.email,
    currentUser.name,
    currentUser.phone,
    setForm,
  ]);

  const handleChangeInputValue = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    if (e.target.name === "name") setErrorMessageName("");
    if (e.target.name === "email") setErrorMessageEmail("");
    if (e.target.name === "cpf") setErrorMessageCpf("");
    if (e.target.name === "phone") setErrorMessagePhone("");
    if (e.target.name === "password") setErrorMessagePassword("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (form.password !== form.confirmPassword) {
      return setErrorMessagePassword(
        "Digite a mesma senha em ambos os campos de senha"
      );
    }

    try {
      if (form.password) {
        await api.put("/user", { ...form }, { headers });
        setForm({});
        setShowPassword(false);
        setShowConfirmPassword(false);
        setShowModalEditProfileSuccess(true);
        setShowModalEditProfile(false);
      } else {
        await api.put(
          "/user",
          { password: userPassword, ...form },
          { headers }
        );
        setForm({});
        setShowPassword(false);
        setShowConfirmPassword(false);
        setShowModalEditProfileSuccess(true);
        setShowModalEditProfile(false);
      }
    } catch (error) {
      if (error.response.data.id === "name") {
        setErrorMessageName(error.response.data.message);
      }
      if (error.response.data.id === "email") {
        setErrorMessageEmail(error.response.data.message);
      }
      if (error.response.data.id === "cpf") {
        setErrorMessageCpf(error.response.data.message);
      }
      if (error.response.data.id === "phone") {
        setErrorMessagePhone(error.response.data.message);
      }
      return;
    }
  };

  const handleClose = () => {
    setShowModalEditProfile(!showModalEditProfile);
    setErrorMessageName("");
    setErrorMessageEmail("");
    setErrorMessageCpf("");
    setErrorMessagePhone("");
    setErrorMessagePassword("");
    setShowPassword(false);
    setShowConfirmPassword(false);
  };

  return (
    <div className="modal-edit-profile">
      <div className="edit-profile-container">
        <img
          className="close"
          src={Close}
          alt="Sair do modo: editar perfil"
          onClick={handleClose}
        />

        <h1 className="title">Edite seu cadastro</h1>

        <form className="edit-profile-form" onSubmit={handleSubmit}>
          <div className="modal-input">
            <label htmlFor="name" className="input-name">
              Nome*
            </label>
            <input
              className={` ${errorMessageName ? "input input-error " : "input"
                }`}
              id="name"
              type="text"
              name="name"
              placeholder="Digite seu nome"
              value={form.name || ""}
              onChange={handleChangeInputValue}
            />
            <div className="error-box">
              {errorMessageName && (
                <span className="erro-message">{errorMessageName}</span>
              )}
            </div>
          </div>
          <div className="modal-input">
            <label htmlFor="email" className="input-name">
              E-mail*
            </label>
            <input
              className={` ${errorMessageEmail ? "input input-error " : "input"
                }`}
              id="email"
              type="email"
              name="email"
              placeholder="Digite seu e-mail"
              value={form.email || ""}
              onChange={handleChangeInputValue}
            />
            <div className="error-box">
              {errorMessageEmail && (
                <span className="">{errorMessageEmail}</span>
              )}
            </div>
          </div>
          <div className="double-input-container">
            <div className="modal-input">
              <label htmlFor="cpf" className="input-name">
                CPF
              </label>
              <input
                className={` ${errorMessageCpf ? "input input-error " : "input"
                  }`}
                id="cpf"
                type="text"
                name="cpf"
                placeholder="Digite seu CPF"
                minlenght={11}
                maxLength={11}
                value={form.cpf}
                onChange={handleChangeInputValue}
              />
              <div className="error-box">
                {errorMessageCpf && <span className="">{errorMessageCpf}</span>}
              </div>
            </div>
            <div className="modal-input">
              <label htmlFor="phone" className="input-name">
                Telefone
              </label>
              <input
                className={` ${errorMessagePhone ? "input input-error " : "input"
                  }`}
                id="phone"
                type="tel"
                name="phone"
                placeholder="Digite seu Telefone"
                value={form.phone}
                onChange={handleChangeInputValue}
              />
              <div className="error-box">
                {errorMessagePhone && (
                  <span className="">{errorMessagePhone}</span>
                )}
              </div>
            </div>
          </div>
          <div className="modal-input">
            <label htmlFor="password" className="input-name">
              Nova Senha
            </label>
            <input
              className={` ${errorMessagePassword ? "input input-error " : "input"
                }`}
              id="password"
              type={showPassword ? "text" : "password"}
              name="password"
              placeholder="Digite uma nova senha"
              minlenght={6}
              maxLength={16}
              value={form.password}
              onChange={handleChangeInputValue}
            />
            <img
              className="password-eye"
              src={showPassword ? OpenEye : CloseEye}
              alt={
                showPassword
                  ? "Visualizar Senha"
                  : "Ocultar Visualização da Senha"
              }
              onClick={() => setShowPassword(!showPassword)}
            />
            <div className="error-box">
              {errorMessagePassword && (
                <span className="">{errorMessagePassword}</span>
              )}
            </div>
          </div>
          <div className="modal-input">
            <label htmlFor="confirm-password" className="input-name">
              Confirmar Senha
            </label>
            <input
              className={` ${errorMessagePassword ? "input input-error " : "input"
                }`}
              id="confirm-password"
              type={showConfirmPassword ? "text" : "password"}
              name="confirmPassword"
              placeholder="Confirme a nova senha"
              minlenght={6}
              maxLength={16}
              value={form.confirmPassword}
              onChange={handleChangeInputValue}
            />
            <img
              className="password-eye"
              src={showConfirmPassword ? OpenEye : CloseEye}
              alt={
                showConfirmPassword
                  ? "Visualizar Confirmação da Senha"
                  : "Ocultar Visualização da Confirmação da Senha"
              }
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
            />
            <div className="error-box">
              {errorMessagePassword && (
                <span className="">{errorMessagePassword}</span>
              )}
            </div>
          </div>

          <button type="submit" className="apply-btn">
            Aplicar
          </button>
        </form>
      </div>
    </div>
  );
}
