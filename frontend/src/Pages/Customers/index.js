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

  const [sortDescending, setSortDescending] = useState(false);
  const [filterStatus, setFilterStatus] = useState("all");
  const [showFilterOptions, setShowFilterOptions] = useState(false);
  const [query, setQuery] = useState("");
  const [showNotFoundMsg, setShowNotFoundMsg] = useState(false);

  useEffect(() => {
    getAllClients();
  }, []);

  const hasOverdueCharge = (client) =>
    (client.charges || []).some(
      (charge) =>
        charge.status === "Pendente" &&
        compareDateStatus(charge.expired_date) === "Vencida"
    );

  const applyClientFilters = (
    searchValue = query,
    statusValue = filterStatus,
    descending = sortDescending
  ) => {
    const normalizedQuery = searchValue.trim().toLowerCase();
    const filteredItems = localClients
      .filter((client) =>
        client.name.toLowerCase().includes(normalizedQuery)
      )
      .filter((client) => {
        if (statusValue === "overdue") return hasOverdueCharge(client);
        if (statusValue === "current") return !hasOverdueCharge(client);
        return true;
      })
      .sort((a, b) =>
        descending
          ? b.name.localeCompare(a.name)
          : a.name.localeCompare(b.name)
      );

    setClientsList(filteredItems);
    setShowNotFoundMsg(
      filteredItems.length === 0 &&
        (normalizedQuery.length > 0 || statusValue !== "all")
    );
  };

  const handleSearch = () => applyClientFilters();

  const handleChangeSearchInput = (e) => {
    const nextQuery = e.target.value;
    setQuery(nextQuery);
    applyClientFilters(nextQuery);
  };

  function handleFilterClient() {
    const nextSortDirection = !sortDescending;
    setSortDescending(nextSortDirection);
    applyClientFilters(query, filterStatus, nextSortDirection);
  }

  const handleStatusFilter = (status) => {
    setFilterStatus(status);
    setShowFilterOptions(false);
    applyClientFilters(query, status);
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
              <div className="customer-filter-container">
                <button
                  type="button"
                  className="filter"
                  aria-label="Filtrar clientes"
                  aria-expanded={showFilterOptions}
                  onClick={() => setShowFilterOptions((visible) => !visible)}
                >
                  <img src={Filter} alt="" />
                </button>
                {showFilterOptions && (
                  <div className="customer-filter-options" role="group" aria-label="Filtrar por situação">
                    <button type="button" onClick={() => handleStatusFilter("all")}>Todos os clientes</button>
                    <button type="button" onClick={() => handleStatusFilter("overdue")}>Inadimplentes</button>
                    <button type="button" onClick={() => handleStatusFilter("current")}>Em dia</button>
                  </div>
                )}
              </div>
              <div className="input-container">
                <input
                  className="input"
                  type="text"
                  placeholder="Pesquisa"
                  value={query}
                  onChange={handleChangeSearchInput}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") handleSearch();
                  }}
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
