import { useEffect } from "react";
import Clients from "../../../Assets/Clients_Clients_Icon.svg";
import Close from "../../../Assets/Modal_Close.svg";
import { useMyContext } from "../../../Hooks/useMyContext";
import api from "../../../services/api";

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
    setClientsList,
    clientId,
    setAllErrorMessagesVoid,
    getCustomerById,
  } = useMyContext();

  useEffect(() => {
    if (type === "edit") {
      console.log("entrei no edit sem querer");
      setForm({
        name: clientData.name,
        email: clientData.email,
        cpf: clientData.cpf,
        phone: clientData.phone,
        address: clientData.address || "",
        complement: clientData.complement || "",
        cep: clientData.cep || "",
        neighborhood: clientData.neighborhood || "",
        city: clientData.city,
        uf: clientData.uf || "",
      });
    }
  }, []);

  const handleClose = () => {
    setForm({});
    setShowModalRegisterCustomer(!showModalRegisterCustomer);
    setAllErrorMessagesVoid();
  };

  const handleChangeInputValue = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    if (e.target.name === "name") setErrorMessageName("");
    if (e.target.name === "email") setErrorMessageEmail("");
    if (e.target.name === "cpf") setErrorMessageCpf("");
    if (e.target.name === "phone") setErrorMessagePhone("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (type === "register") {
        await api.post("/clients", { ...form }, { headers });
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
        await api.put(`/clients/${clientId}`, { ...form }, { headers });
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
      console.log(error.response);
      if (error.response.data.id === "name")
        setErrorMessageName(error.response.data.message);
      if (error.response.data.id === "email")
        setErrorMessageEmail(error.response.data.message);
      if (error.response.data.id === "cpf")
        setErrorMessageCpf(error.response.data.message);
      if (error.response.data.id === "phone")
        setErrorMessagePhone(error.response.data.message);
    }
  };

  useEffect(() => {
    if (type === "register") {
      setForm({});
      return () => {
        const getClient = async () => {
          const { data } = await api.get("/clients", {
            headers,
          });
          setClientsList([...data]);
        };
        getClient();
      };
    }

    if (type === "edit") {
      getCustomerById();
    }
  }, []);

  function searchCep(cep) {
    const cepConverted = cep.replace(" ", "");
    if (cepConverted.length !== 8)
      return setErrorMessageCep("Esse CEP não existe. Digite um CEP válido.");
    fetch(`https:viacep.com.br/ws/${form.cep}/json/`)
      .then((response) => response.json())
      .then((data) => {
        if (data.erro) {
          return setErrorMessageCep(
            "Esse CEP não existe. Digite um CEP válido."
          );
        } else {
          const apiData = {
            city: data.localidade,
            address: data.logradouro,
            uf: data.uf,
            neighborhood: data.bairro,
          };
          const newForm = { ...form, ...apiData };
          setForm(newForm);
        }
      });
  }

  useEffect(() => {
    if (form.cep) {
      if (form.cep.length === 8 && !isNaN(form.cep)) {
        return searchCep(form.cep);
      }
      return setErrorMessageCep("Esse CEP não existe. Digite um CEP válido.");
    }
  }, [form.cep]);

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
              placeholder="Digite seu nome"
              value={form.name}
              onChange={handleChangeInputValue}
            />
            <div className="error-box">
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
              placeholder="Digite seu e-mail"
              value={form.email}
              onChange={handleChangeInputValue}
            />
            <div className="error-box">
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
              value={form.address}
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
                placeholder="Digite o CEP"
                value={form.cep}
                onChange={handleChangeInputValue}
              />
              <div className="error-box"></div>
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
                value={form.neighborhood}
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
                value={form.city}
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
                placeholder="Digite a UF"
                value={form.uf || ""}
                onChange={handleChangeInputValue}
              />
              <div className="error-box"></div>
            </div>
          </div>

          <div className="container-buttons">
            <button type="reset" className="cancel-btn" onClick={handleClose}>
              Cancelar
            </button>
            <button type="submit" className="apply-btn">
              Aplicar
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
