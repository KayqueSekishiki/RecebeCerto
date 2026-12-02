import "./styles.css";
import Close from "../../../Assets/Modal_Close.svg";
import Icon from "../../../Assets/Modal_Charges_Icon.svg";
import GreyCheck from "../../../Assets/Checkbox_Grey.svg";
import GreenCheck from "../../../Assets/Checkbox_Green.svg";
import { useCallback, useEffect, useState } from "react";
import { useMyContext } from "../../../Hooks/useMyContext";
import api from "../../../services/api.js";
import { getItem } from "../../../Utils/storage";
import { parseLocalDate } from "../../../Utils/date";

export const ModalRegisterTransaction = ({ type }) => {
  const {
    setShowModalAddCharge,
    clientData,
    clientsList,
    chargeData,
    setChargeData,
    headers,
    clientChargesData,
    setClientChargesData,
    form,
    setForm,
    setShowPopup,
    setPopUpMsg,
    getAllCustomerCharges,
    getAllCharges,
    formatValues,
  } = useMyContext();

  const [formEdit, setFormEdit] = useState({});
  const [selectedClient, setSelectedClient] = useState(null);
  const [payedChargeCheck, setPayedChargeCheck] = useState(true);
  const chargeId = Number(getItem("charge_id"));
  const selectedClientId = Number(getItem("client_id")) || clientData.id;
  const clientFromList = clientsList.find(
    (client) => Number(client.id) === Number(selectedClientId)
  );
  const registerClientName =
    clientFromList?.name ||
    (Number(clientData.id) === Number(selectedClientId) ? clientData.name : "") ||
    (Number(selectedClient?.id) === Number(selectedClientId)
      ? selectedClient.name
      : "");

  const getChargeInfos = useCallback(async () => {
    const { data } = await api.get("/charges", { headers });
    const infos = data.filter((charge) => charge.id === chargeId);
    setChargeData(infos[0]);
    const date = parseLocalDate(infos[0].expired_date);
    const formatValueDate = (val) => {
      if (val <= 9) {
        return `0${val}`;
      }
      return val;
    };

    setFormEdit({
      client_id: infos[0].client_id,
      description: infos[0].description,
      expired_date: `${date.getFullYear()}-${formatValueDate(
        Number(date.getMonth() + 1)
      )}-${formatValueDate(Number(date.getDate()))}`,
      value: formatValues(infos[0].value),
      status: infos[0].status,
    });
    infos[0].status === "Pago"
      ? setPayedChargeCheck(true)
      : setPayedChargeCheck(false);
  }, [chargeId, formatValues, headers, setChargeData]);

  useEffect(() => {
    if (type === "edit") {
      getChargeInfos();
    }
  }, [getChargeInfos, type]);

  useEffect(() => {
    if (type !== "register" || !selectedClientId) {
      return;
    }

    if (clientFromList) {
      setSelectedClient(clientFromList);
      return;
    }

    if (Number(clientData.id) === Number(selectedClientId) && clientData.name) {
      setSelectedClient(clientData);
      return;
    }

    let isActive = true;
    api
      .get(`/clients/${selectedClientId}`, { headers })
      .then(({ data }) => {
        if (isActive) {
          setSelectedClient(data.client || data);
        }
      })
      .catch(() => {
        if (isActive) {
          setSelectedClient(null);
        }
      });

    return () => {
      isActive = false;
    };
  }, [type, selectedClientId, clientFromList, clientData, headers]);

  useEffect(() => {
    if (type === "register") {
      setForm({
        client_id: selectedClientId,
        description: "",
        expired_date: "",
        value: "",
        status: "Pago",
      });
    }

    if (type === "edit") {
      //   setForm({
      //     client_id: chargeData.cliente_id,
      //     id: chargeData.id,
      //     description: formEdit.description,
      //     expired_date: formEdit.expired_date,
      //     value: formEdit.value,
      //     status: formEdit.status,
      //   });
    }
  }, [selectedClientId, setForm, type]);

  useEffect(() => {
    const status = payedChargeCheck ? "Pago" : "Pendente";
    setForm((currentForm) => ({ ...currentForm, status }));
    setFormEdit((currentForm) => ({ ...currentForm, status }));
  }, [payedChargeCheck, setForm]);

  const handleInput = (e) => {
    if (type === "register") {
      setForm({
        ...form,
        client_id: selectedClientId,
        [e.target.name]: e.target.value,
      });
    } else {
      setFormEdit({
        ...formEdit,
        id: chargeData.id,
        [e.target.name]: e.target.value,
      });
    }
  };

  const handleCoin = async (e) => {
    if (type === "register") {
      let localValue = formatValues(e.target.value);
      setForm({ ...form, [e.target.name]: localValue });
      if (localValue === "NaN") {
        setForm({ ...form, [e.target.name]: "" });
      }
    } else {
      let localValue = formatValues(e.target.value);
      setFormEdit({ ...formEdit, [e.target.name]: localValue });
      if (localValue === "NaN") {
        setFormEdit({ ...formEdit, [e.target.name]: "" });
      }
    }

    console.log(formEdit);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (type === "register") {
        const newValue = form.value;
        const { data } = await api.post(
          "/charges",
          {
            ...form,
            value: newValue
              ? Number(newValue.replace(",", "").replace(".", ""))
              : "",
          },
          { headers }
        );
        setClientChargesData([...clientChargesData, { ...data }]);
        setShowModalAddCharge(false);
        setForm({});
        getAllCharges();
        getAllCustomerCharges();
        setPopUpMsg("Cobrança cadastrada com sucesso");
        setTimeout(() => {
          setShowPopup(true);
        }, 1000);
        setTimeout(() => {
          setShowPopup(false);
        }, 2500);
      } else {
        const newValue = formEdit.value;
        await api.put(
          `/charges/${chargeData.id}`,
          {
            ...formEdit,
            value: newValue
              ? Number(newValue.replace(",", "").replace(".", ""))
              : "",
          },
          { headers }
        );
        setShowModalAddCharge(false);
        setForm({});
        getAllCustomerCharges();
        getAllCharges();
        setPopUpMsg("Cobrança atualizada com sucesso");
        setTimeout(() => {
          setShowPopup(true);
        }, 1000);
        setTimeout(() => {
          setShowPopup(false);
        }, 2500);
      }
    } catch (error) {}
  };

  return (
    <div className="modal-register-transaction">
      <div className="register-transaction-container">
        <div className="register-transaction-container-header">
          <img className="image" alt="" src={Icon} />
          <h2>
            {type === "register"
              ? "Cadastro de Cobrança"
              : "Edição de Cobrança"}
          </h2>
          <img
            className="button-close"
            alt="Botão Fechar"
            src={Close}
            onClick={() => setShowModalAddCharge(false)}
          />
        </div>

        <form className="register-transaction-form" onSubmit={handleSubmit}>
          <label htmlFor="name">Nome*</label>
          <input
            id="name"
            className="input-nome-modal"
            value={type === "register" ? registerClientName : chargeData.name || ""}
            disabled
          ></input>
          <span className="transaction-form-error-message"></span>
          <label htmlFor="description">Descrição*</label>
          <textarea
            className="input-descricao"
            placeholder="Digite a descrição"
            name="description"
            id="description"
            value={
              type === "register" ? form.description : formEdit.description
            }
            onChange={handleInput}
          ></textarea>
          <div className="container-midform-inputs-flex">
            <div className="minicontainer-label-input">
              <label htmlFor="expired_date">Vencimento*</label>
              <input
                placeholder="Ex: 10/11/2022"
                name="expired_date"
                id="expired_date"
                value={
                  type === "register"
                    ? form.expired_date
                    : formEdit.expired_date
                }
                onChange={handleInput}
                type="date"
              ></input>
            </div>
            <div className="minicontainer-label-input">
              <label htmlFor="value">Valor*</label>
              <input
                placeholder="Valor"
                name="value"
                id="value"
                value={type === "register" ? form.value : formEdit.value}
                onChange={handleCoin}
              ></input>
            </div>
          </div>

          <label>Status*</label>
          <div
            className="checkbox first"
            onClick={() => setPayedChargeCheck(true)}
          >
            <img alt="" src={payedChargeCheck ? GreenCheck : GreyCheck} />
            <p>Cobrança Paga</p>
          </div>
          <div
            className="checkbox second"
            onClick={() => setPayedChargeCheck(false)}
          >
            <img alt="" src={!payedChargeCheck ? GreenCheck : GreyCheck} />
            <p>Cobrança Pendente</p>
          </div>
          <div className="container-modal-register-transactions-btns">
            <button
              className="btn-cancel-register-transaction"
              onClick={() => setShowModalAddCharge(false)}
            >
              Cancelar
            </button>
            <button className="btn-apply-register-transaction" type="submit">
              Aplicar
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
