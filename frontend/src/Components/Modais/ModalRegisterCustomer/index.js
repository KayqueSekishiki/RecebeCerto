import { useEffect, useState } from "react";
import Clients from "../../../Assets/Clients_Clients_Icon.svg";
import Close from "../../../Assets/Modal_Close.svg";
import { useMyContext } from "../../../Hooks/useMyContext";
import api from "../../../services/api";
import { getItem } from "../../../Utils/storage";
import {
  isValidBrazilianPhone,
  isValidCpf,
  isValidEmail,
  isValidName,
  isValidUf,
  onlyDigits,
} from "../../../Utils/clientValidation";

import "./styles.css";

export default function ModalRegisterCustomer({ type }) {
  const {
    showModalRegisterCustomer,
    setShowModalRegisterCustomer,

    setShowPopup,
    setPopUpMsg,
    errorMessageName,
    setErrorMessageName,
    errorMessageEmail,
    setErrorMessageEmail,
    errorMessageCpf,
    setErrorMessageCpf,
    errorMessagePhone,
    setErrorMessagePhone,
    errorMessageCep,
    setErrorMessageCep,
    form,
    setForm,
    headers,
    clientData,
    setClientData,
    setAllErrorMessagesVoid,
    getCustomerById,
    getAllClients,
  } = useMyContext();
  const [errorMessageUf, setErrorMessageUf] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isValidatingCep, setIsValidatingCep] = useState(false);

  useEffect(() => {
    if (type === "edit") {
      setForm({
        name: clientData.name || "",
        email: clientData.email || "",
        cpf: onlyDigits(clientData.cpf || ""),
        phone: onlyDigits(clientData.phone || ""),
        address: clientData.address || "",
        complement: clientData.complement || "",
        cep: onlyDigits(clientData.cep || ""),
        neighborhood: clientData.neighborhood || "",
        city: clientData.city || "",
        uf: clientData.uf || "",
      });
    }
  }, [clientData, setForm, type]);

  const handleClose = () => {
    setForm({});
    setShowModalRegisterCustomer(false);
    setAllErrorMessagesVoid();
    setErrorMessageUf("");
  };

  const handleChangeInputValue = (e) => {
    const { name, value } = e.target;
    const formattedValue =
      name === "cpf"
        ? onlyDigits(value).slice(0, 11)
        : name === "phone"
          ? onlyDigits(value).slice(0, 11)
          : name === "cep"
            ? onlyDigits(value).slice(0, 8)
            : name === "uf"
              ? value.toUpperCase().slice(0, 2)
              : value;

    setForm((currentForm) => ({ ...currentForm, [name]: formattedValue }));
    if (e.target.name === "name") setErrorMessageName("");
    if (e.target.name === "email") setErrorMessageEmail("");
    if (e.target.name === "cpf") setErrorMessageCpf("");
    if (e.target.name === "phone") setErrorMessagePhone("");
    if (e.target.name === "cep") setErrorMessageCep("");
    if (e.target.name === "uf") setErrorMessageUf("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      let isValid = true;

      if (!isValidName(form.name || "")) {
        setErrorMessageName("Informe um nome válido com pelo menos 2 caracteres.");
        isValid = false;
      }
      if (!isValidEmail(form.email || "")) {
        setErrorMessageEmail("Informe um e-mail válido.");
        isValid = false;
      }
      if (!isValidCpf(form.cpf || "")) {
        setErrorMessageCpf("Informe um CPF válido.");
        isValid = false;
      }
      if (!isValidBrazilianPhone(form.phone || "")) {
        setErrorMessagePhone("Informe um telefone brasileiro válido com DDD.");
        isValid = false;
      }
      if (!isValid) return;

      let validatedAddress = null;
      if (onlyDigits(form.cep || "").length > 0) {
        validatedAddress = await searchCep(form.cep);
        if (!validatedAddress) isValid = false;
      }

      const ufToValidate = validatedAddress?.uf || form.uf || "";
      if (ufToValidate && !isValidUf(ufToValidate)) {
        setErrorMessageUf("Informe uma UF válida com 2 letras.");
        isValid = false;
      }

      if (!isValid) return;

      const clientForm = {
        ...form,
        ...(validatedAddress || {}),
        name: form.name.trim(),
        email: form.email.trim().toLowerCase(),
        cpf: onlyDigits(form.cpf),
        phone: onlyDigits(form.phone),
        cep: onlyDigits(form.cep || ""),
        uf: (validatedAddress?.uf || form.uf || "").toUpperCase(),
      };

      if (type === "register") {
        await api.post("/clients", clientForm, { headers });
        await getAllClients();
        setForm({});
        setShowModalRegisterCustomer(false);
        setPopUpMsg("Cadastro concluído com sucesso");
        setTimeout(() => {
          setShowPopup(true);
        }, 1000);
        setTimeout(() => {
          setShowPopup(false);
        }, 2500);
      } else {
        const clientId = Number(getItem("client_id"));
        const { data } = await api.put(
          "/clients/" + clientId,
          clientForm,
          { headers }
        );
        setClientData(data);
        setForm({});
        setShowModalRegisterCustomer(false);
        setPopUpMsg("Edições de cadastro concluídas com sucesso");
        setTimeout(() => {
          setShowPopup(true);
        }, 1000);
        setTimeout(() => {
          setShowPopup(false);
        }, 2500);
      }
    } catch (error) {
      const responseError = error.response?.data;
      if (responseError?.id === "name")
        setErrorMessageName(responseError.message);
      if (responseError?.id === "email")
        setErrorMessageEmail(responseError.message);
      if (responseError?.id === "cpf")
        setErrorMessageCpf(responseError.message);
      if (responseError?.id === "phone")
        setErrorMessagePhone(responseError.message);
      if (responseError?.id === "cep")
        setErrorMessageCep(responseError.message);
      if (responseError?.id === "uf")
        setErrorMessageUf(responseError.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  useEffect(() => {
    if (type === "register") {
      setForm({});
      setAllErrorMessagesVoid();
      setErrorMessageUf("");
      return;
    }

    if (type === "edit") {
      getCustomerById();
    }
  }, [getCustomerById, setAllErrorMessagesVoid, setErrorMessageUf, setForm, type]);

  async function searchCep(cep) {
    const digits = onlyDigits(cep);
    if (digits.length !== 8) {
      setErrorMessageCep("Informe um CEP com 8 números.");
      return false;
    }

    setIsValidatingCep(true);
    try {
      const response = await fetch(`https://viacep.com.br/ws/${digits}/json/`);
      if (!response.ok) throw new Error("Falha ao consultar o CEP.");
      const data = await response.json();
      if (data.erro) {
        setErrorMessageCep("CEP não encontrado. Confira os números digitados.");
        return false;
      }

      const address = {
        address: data.logradouro || form.address || "",
        neighborhood: data.bairro || form.neighborhood || "",
        city: data.localidade || form.city || "",
        uf: data.uf || form.uf || "",
      };
      setForm((currentForm) => ({
        ...currentForm,
        cep: digits,
        ...address,
      }));
      setErrorMessageCep("");
      setErrorMessageUf("");
      return address;
    } catch (error) {
      setErrorMessageCep(
        "Não foi possível validar o CEP agora. Confira sua conexão e tente novamente."
      );
      return false;
    } finally {
      setIsValidatingCep(false);
    }
  }

  return (
    <div className="modal-register-customer">
      <div className="register-customer-container">
        <img
          className="close"
          src={Close}
          alt="Sair do modo: editar perfil"
          onClick={handleClose}
        />

        <div className="register-customer-header">
          <img
            className="customers"
            src={Clients}
            alt="Cadastro do Cliente"
            onClick={() =>
              setShowModalRegisterCustomer(!showModalRegisterCustomer)
            }
          />
          <h1 className="title">
            {type === "register" ? "Cadastro do Cliente" : "Editar Cliente"}
          </h1>
        </div>

        <form className="register-customer-form" onSubmit={handleSubmit}>
          <div className="input-container">
            <label htmlFor="name" className="input-name">
              Nome*
            </label>
            <input
              className={` ${
                errorMessageName ? "input input-error " : "input"
              }`}
              id="name"
              type="text"
              name="name"
              autoComplete="name"
              required
              maxLength={120}
              placeholder="Digite seu nome"
              value={form.name || ""}
              onChange={handleChangeInputValue}
            />
            <div className="error-box" id="name-error">
              {errorMessageName && (
                <span className="erro-message">{errorMessageName}</span>
              )}
            </div>
          </div>
          <div className="input-container">
            <label htmlFor="email" className="input-name">
              E-mail*
            </label>
            <input
              className={` ${
                errorMessageEmail ? "input input-error " : "input"
              }`}
              id="email"
              type="email"
              name="email"
              autoComplete="email"
              required
              maxLength={254}
              placeholder="Digite seu e-mail"
              value={form.email || ""}
              onChange={handleChangeInputValue}
            />
            <div className="error-box" id="email-error">
              {errorMessageEmail && (
                <span className="">{errorMessageEmail}</span>
              )}
            </div>
          </div>
          <div className="double-input-container">
            <div className="input-container">
              <label htmlFor="cpf" className="input-name">
                CPF*
              </label>
              <input
                className={` ${
                  errorMessageCpf ? "input input-error " : "input"
                }`}
                id="cpf"
                type="text"
                name="cpf"
                inputMode="numeric"
                autoComplete="off"
                required
                placeholder="Somente 11 números"
                minLength={11}
                maxLength={11}
                value={form.cpf || ""}
                onChange={handleChangeInputValue}
              />
              <div className="error-box" id="cpf-error">
                {errorMessageCpf && <span className="">{errorMessageCpf}</span>}
              </div>
            </div>
            <div className="input-container">
              <label htmlFor="phone" className="input-name">
                Telefone*
              </label>
              <input
                className={` ${
                  errorMessagePhone ? "input input-error " : "input"
                }`}
                id="phone"
                type="tel"
                name="phone"
                inputMode="tel"
                autoComplete="tel"
                required
                placeholder="DDD + número (10 ou 11 dígitos)"
                maxLength={11}
                value={form.phone || ""}
                onChange={handleChangeInputValue}
              />
              <div className="error-box" id="phone-error">
                {errorMessagePhone && (
                  <span className="">{errorMessagePhone}</span>
                )}
              </div>
            </div>
          </div>
          <div className="input-container">
            <label htmlFor="address" className="input-name">
              Endereço
            </label>
            <input
              className="input"
              id="address"
              type="text"
              name="address"
              placeholder="Digite o endereço"
              value={form.address || ""}
              onChange={handleChangeInputValue}
            />
            <div className="error-box"></div>
          </div>
          <div className="input-container">
            <label htmlFor="complement" className="input-name">
              Complemento
            </label>
            <input
              className="input"
              id="complement"
              type="text"
              name="complement"
              placeholder="Digite o complemento"
              value={form.complement || ""}
              onChange={handleChangeInputValue}
            />
            <div className="error-box"></div>
          </div>

          <div className="double-input-container">
            <div className="input-container">
              <label htmlFor="cep" className="input-name">
                CEP
              </label>
              <input
                className="input"
                id="cep"
                type="text"
                name="cep"
                inputMode="numeric"
                autoComplete="postal-code"
                placeholder="8 números"
                maxLength={8}
                value={form.cep || ""}
                onBlur={() => {
                  if (onlyDigits(form.cep || "").length === 8) {
                    searchCep(form.cep);
                  }
                }}
                onChange={handleChangeInputValue}
              />
              <div className="error-box" id="cep-error">
                {errorMessageCep && <span>{errorMessageCep}</span>}
              </div>
            </div>
            <div className="input-container">
              <label htmlFor="neighborhood" className="input-name">
                Bairro
              </label>
              <input
                className="input"
                id="neighborhood"
                type="text"
                name="neighborhood"
                placeholder="Digite o bairro"
                value={form.neighborhood || ""}
                onChange={handleChangeInputValue}
              />
              <div className="error-box"></div>
            </div>
          </div>
          <div className="double-input-container">
            <div className="input-container">
              <label htmlFor="city" className="input-name">
                Cidade
              </label>
              <input
                className="input-city"
                id="city"
                type="text"
                name="city"
                placeholder="Digite a cidade"
                value={form.city || ""}
                onChange={handleChangeInputValue}
              />
              <div className="error-box"></div>
            </div>
            <div className="input-container">
              <label htmlFor="uf" className="input-name">
                UF
              </label>
              <input
                className="input-uf"
                id="uf"
                type="text"
                name="uf"
                maxLength={2}
                autoCapitalize="characters"
                placeholder="Digite a UF"
                value={form.uf || ""}
                onChange={handleChangeInputValue}
              />
              <div className="error-box" id="uf-error">
                {errorMessageUf && <span>{errorMessageUf}</span>}
              </div>
            </div>
          </div>

          <div className="container-buttons">
            <button type="button" className="cancel-btn" onClick={handleClose}>
              Cancelar
            </button>
            <button
              type="submit"
              className="apply-btn"
              disabled={isSubmitting || isValidatingCep}
            >
              {isValidatingCep
                ? "Validando CEP..."
                : isSubmitting
                  ? "Salvando..."
                  : "Aplicar"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
