import { useEffect, useState } from "react";
import Clients from "../../Assets/Clients_Clients_Icon.svg";
import CreateCharge from "../../Assets/Clients_Create_Charges_Button.svg";
import Filter from "../../Assets/Clients_Filter_Button.svg";
import Search from "../../Assets/Clients_Search_Icon.svg";
import Sort from "../../Assets/Clients_Sort.svg";
import { Aside } from "../../Components/Aside";
import { Header } from "../../Components/Header";
import ModalRegisterCustomer from "../../Components/Modais/ModalRegisterCustomer";
import { ModalRegisterTransaction } from "../../Components/Modais/ModalRegisterTransaction";
import { NotFoundDiv } from "../../Components/NotFoundDiv";
import { PopUp } from "../../Components/Popup";
import { useMyContext } from "../../Hooks/useMyContext";
import { compareDateStatus } from "../../Utils/date";
import { setItem } from "../../Utils/storage";
import "./styles.css";
export const Customers = () => {
  const {
    navigate,
    showModalRegisterCustomer,
    setShowModalRegisterCustomer,
    showModalAddCharge,
    setShowModalAddCharge,
    showPopup,
    clientsList,
    setClientsList,
    setClientName,
    modalType,
    setModalType,
    localClients,
    getAllClients,
    showOnlyFilteredClients
  } = useMyContext();

  const [clientFilter, setClientFilter] = useState(false);
  const [query, setQuery] = useState("");
  const [showNotFoundMsg, setShowNotFoundMsg] = useState(false);

  useEffect(() => {
    getAllClients();
  }, []);

  const handleSearch = () => {
    if (query === " ") {
      return;
    }
    const filteredItems = clientsList.filter((item) => {
      return item.name.toLowerCase().includes(query.toLowerCase());
    });
    if (filteredItems.length < 1) {
      setShowNotFoundMsg(true);
    }
    setClientsList([...filteredItems]);
  };

  const handleChangeSearchInput = (e) => {
    setQuery(e.target.value);
    if (e.target.value === "") {
      setShowNotFoundMsg(false);
      setClientsList([...localClients]);
    }
  };

  function handleFilterClient() {
    const newListChargesClient = [...clientsList];
    if (clientFilter) {
      newListChargesClient.sort((a, b) => {
        return a.name.localeCompare(b.name);
      });
    } else if (!clientFilter) {
      newListChargesClient.sort((a, b) => {
        return b.name.localeCompare(a.name);
      });
    }

    setClientFilter(!clientFilter);
    return setClientsList(newListChargesClient);
  }

  const checkExpiredDates = (client) => {
    if (client && client.charges) {
      const allPendingCharges = client.charges?.filter(
        (charge) => charge.status === "Pendente"
      );
      if (allPendingCharges.length > 0) {
        return allPendingCharges.map((charge) =>
          compareDateStatus(charge.expired_date)
        );
      } else {
        return [];
      }
    }
  };

  return (
    <div className="container-customers">
      <Aside page={"customers"} />
      <div className="customers-right">
        <Header page={"customers"} />
        <main className="container-main">
          <div className="container-one">
            <div className="leftside">
              <img className="image" src={Clients} alt="clientes" />
              <span className="title">Clientes</span>
            </div>

            <div className="rightside">
              <button
                id="add-customer-btn"
                className="add-customer-btn"
                onClick={() => {
                  setShowModalRegisterCustomer(!showModalRegisterCustomer);
                }}
              >
                + Adicionar cliente
              </button>
              <img className="filter" src={Filter} alt="Filtros de cLientes" />
              <div className="input-container">
                <input
                  className="input"
                  type="text"
                  placeholder="Pesquisa"
                  value={query}
                  onChange={handleChangeSearchInput}
                ></input>
                <img
                  className="icon"
                  src={Search}
                  alt="Pesquisar pelo cliente"
                  onClick={() => handleSearch()}
                />
              </div>
            </div>
          </div>
          {showNotFoundMsg && (
            <div className="container-not-found-div">
              <NotFoundDiv />
            </div>
          )}
          {!showNotFoundMsg && (
            <div className="container-two">
              <div className="container-two-header">
                <div className="slot slot--name">
                  <img
                    onClick={handleFilterClient}
                    className="image"
                    src={Sort}
                    alt="Ordenar Clientes"
                  />
                  <span>Cliente</span>
                </div>
                <span className="slot slot--cpf">CPF</span>
                <span className="slot slot--email">E-mail</span>
                <span className="slot slot--phone">Telefone</span>
                <span className="slot slot--status">Status</span>
                <span className="slot slot--create-charge">Criar Cobrança</span>
              </div>
              <div className="customer-list">
                {clientsList.map((client) => (
                  <div className="customer" key={client.id}>
                    <span
                      className="slot slot--name"
                      onClick={() => {
                        setItem("client_id", client.id);
                        setClientName(client.name);
                        navigate(`/clientes/details`);
                      }}
                    >
                      {client.name}
                    </span>
                    <span className="slot slot--cpf">{client.cpf}</span>
                    <span className="slot slot--email">{client.email}</span>
                    <span className="slot slot--phone">{client.phone}</span>
                    <span className="slot slot--status">
                      <div
                        className={
                          checkExpiredDates(client).some(
                            (status) => status === "Vencida"
                          )
                            ? "defaulter"
                            : "inDay"
                        }
                      >
                        {checkExpiredDates(client).some(
                          (status) => status === "Vencida"
                        )
                          ? "Inadimplente"
                          : "Em dia"}
                      </div>
                    </span>
                    <div className="slot slot--create-charge">
                      <div className="slot-button">
                        <img
                          className="image"
                          src={CreateCharge}
                          alt="Criar Cobrança"
                          onClick={() => {
                            setItem("client_id", client.id);
                            setModalType("register");
                            setShowModalAddCharge(true);
                            //   getCustomerById();
                          }}
                        />
                        <span className="span">Cobrança</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </main>
      </div>
      {showModalRegisterCustomer && <ModalRegisterCustomer type={"register"} />}
      {showModalAddCharge && <ModalRegisterTransaction type={modalType} />}
      {showPopup && <PopUp />}
    </div>
  );
};
