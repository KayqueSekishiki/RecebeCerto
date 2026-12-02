import { useEffect, useState } from "react";
import ChargesIcon from "../../Assets/Aside_Charges_Gray.svg";
import Delete from "../../Assets/Charges_Delete.svg";
import Filter from "../../Assets/Clients_Filter_Button.svg";
import Search from "../../Assets/Clients_Search_Icon.svg";
import Sort from "../../Assets/Clients_Sort.svg";
import Edit from "../../Assets/Header_Modal_Edit_Button.svg";
import { Aside } from "../../Components/Aside";
import { Header } from "../../Components/Header";
import { ModalChargesDetails } from "../../Components/Modais/ModalChargesDetails";
import ModalDeleteCharge from "../../Components/Modais/ModalDeleteCharge";
import { ModalRegisterTransaction } from "../../Components/Modais/ModalRegisterTransaction";
import { NotFoundDiv } from "../../Components/NotFoundDiv";
import { PopUp } from "../../Components/Popup/index.js";
import { useMyContext } from "../../Hooks/useMyContext";
import { compareDateStatus, currentDateFormatted } from "../../Utils/date";
import { setItem } from "../../Utils/storage";
import "./styles.css";

export const Charges = () => {
  const {
    allCharges,
    setAllCharges,
    showModalDeleteCharge,
    setShowModalDeleteCharge,
    showModalAddCharge,
    setShowModalAddCharge,
    showPopup,
    showModalChargeDetails,
    setShowModalChargeDetails,
    setModalChargeDetailsData,
    localCharges,
    getAllCharges,
    popupType,
    formatValues,
  } = useMyContext();

  const [clientFilter, setClientFilter] = useState(false);
  const [idCobFilter, setIdCobFilter] = useState(false);
  const [statusFilter, setStatusFilter] = useState("all");
  const [showFilterOptions, setShowFilterOptions] = useState(false);
  const [query, setQuery] = useState("");
  const [showNotFoundMsg, setShowNotFoundMsg] = useState(false);

  useEffect(() => {
    getAllCharges();
  }, [getAllCharges]);

  const applyChargeFilters = (searchValue = query, nextStatus = statusFilter) => {
    const normalizedQuery = searchValue.trim().toLowerCase();
    const filteredItems = localCharges
      .filter((charge) => charge.name.toLowerCase().includes(normalizedQuery))
      .filter((charge) => {
        if (nextStatus === "paid") return charge.status === "Pago";
        if (nextStatus === "overdue") {
          return (
            charge.status === "Pendente" &&
            compareDateStatus(charge.expired_date) === "Vencida"
          );
        }
        if (nextStatus === "pending") {
          return (
            charge.status === "Pendente" &&
            compareDateStatus(charge.expired_date) !== "Vencida"
          );
        }
        return true;
      });

    setAllCharges(filteredItems);
    setShowNotFoundMsg(
      filteredItems.length === 0 &&
        (normalizedQuery.length > 0 || nextStatus !== "all")
    );
  };

  const handleSearch = () => applyChargeFilters();

  const handleChangeSearchInput = (e) => {
    const nextQuery = e.target.value;
    setQuery(nextQuery);
    applyChargeFilters(nextQuery);
  };

  const handleStatusFilter = (status) => {
    setStatusFilter(status);
    setShowFilterOptions(false);
    applyChargeFilters(query, status);
  };

  function handleFilterClient() {
    const newListChargesClient = [...allCharges];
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
    return setAllCharges(newListChargesClient);
  }

  function handleFilterIdCob() {
    const newListChargesIdCob = [...allCharges];

    if (idCobFilter) {
      newListChargesIdCob.sort((a, b) => {
        return a.id - b.id;
      });
    } else if (!idCobFilter) {
      newListChargesIdCob.sort((a, b) => {
        return b.id - a.id;
      });
    }
    setIdCobFilter(!idCobFilter);
    return setAllCharges(newListChargesIdCob);
  }

  const handleOpenChargeDetailsModal = (charge) => {
    setShowModalChargeDetails(true);
    setModalChargeDetailsData({ ...charge });
  };
  return (
    <div className="container-charges">
      <Aside page={"charges"} />
      <div className="charges-right">
        <Header page={"charges"} />
        <main className="container-main">
          <div className="container-one">
            <div className="leftside">
              <img className="image" src={ChargesIcon} alt="cobranças" />
              <span className="title">Cobranças</span>
            </div>

            <div className="rightside">
              <div className="charge-filter-container">
                <button
                  type="button"
                  className="filter"
                  aria-label="Filtrar cobranças"
                  aria-expanded={showFilterOptions}
                  onClick={() => setShowFilterOptions((visible) => !visible)}
                >
                  <img src={Filter} alt="" />
                </button>
                {showFilterOptions && (
                  <div
                    className="customer-filter-options"
                    role="group"
                    aria-label="Filtrar por situação"
                  >
                    <button type="button" onClick={() => handleStatusFilter("all")}>Todas as cobranças</button>
                    <button type="button" onClick={() => handleStatusFilter("paid")}>Pagas</button>
                    <button type="button" onClick={() => handleStatusFilter("pending")}>Pendentes</button>
                    <button type="button" onClick={() => handleStatusFilter("overdue")}>Vencidas</button>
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
                <div className="slot slot--name " onClick={handleFilterClient}>
                  <img
                    className="image"
                    src={Sort}
                    alt="Ordenar Clientes Pelo Nome"
                  />
                  <span>Cliente</span>
                </div>
                <div
                  className="slot slot--charge-id"
                  onClick={handleFilterIdCob}
                >
                  <img
                    className="image"
                    src={Sort}
                    alt="Ordenar Clientes Pelo Indentificador das Cobranças"
                  />
                  <span>ID Cob.</span>
                </div>
                <span className="slot slot--value">Valor</span>
                <span className="slot slot--expiration-date">
                  Data de venc.
                </span>
                <span className="slot slot--status">Status</span>
                <span className="slot slot--description">Descrição</span>
                <span className="slot slot--ghost"></span>
              </div>
              <div className="container-two-hero">
                {allCharges.map((charge) => {
                  return (
                    <div className="charges" key={charge.id}>
                      <span
                        className="slot slot--name"
                        onClick={() => handleOpenChargeDetailsModal(charge)}
                      >
                        {charge.name}
                      </span>
                      <span className="slot slot--charge-id">{charge.id}</span>
                      <span className="slot slot--value">
                        R$ {formatValues(charge.value)}
                      </span>
                      <span className="slot slot--expiration-date">
                        {currentDateFormatted(charge.expired_date)}
                      </span>
                      <span className="slot slot--status">
                        {charge.status === "Pago" ? (
                          <div className="status-all status--paid">Pago</div>
                        ) : compareDateStatus(charge.expired_date) ===
                          "Vencida" ? (
                          <div className="status-all status--overdue">
                            Vencida
                          </div>
                        ) : (
                          compareDateStatus(charge.expired_date) ===
                            "Pendente" && (
                            <div className="status-all status--pending">
                              Pendente
                            </div>
                          )
                        )}
                      </span>
                      <div className="slot slot--description">
                        {charge.description}
                      </div>
                      <span className="slot slot--ghost">
                        <div className="slot-button">
                          <img
                            alt="Editar Cobrança"
                            className="image"
                            src={Edit}
                            onClick={() => {
                              setShowModalAddCharge(!showModalAddCharge);
                              setItem("charge_id", charge.id);
                            }}
                          />
                          <span className="span--edit">Editar</span>
                        </div>
                        <div className="slot-button">
                          <img
                            className="image"
                            src={Delete}
                            alt="Excluir Cobrança"
                            onClick={() => {
                              setItem("charge_id", charge.id);
                              setShowModalDeleteCharge(!showModalDeleteCharge);
                            }}
                          />
                          <span className="span--delete ">Excluir</span>
                        </div>
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </main>
      </div>
      {showModalDeleteCharge && <ModalDeleteCharge />}
      {showModalAddCharge && <ModalRegisterTransaction type={"edit"} />}
      {showPopup && <PopUp type={popupType} />}
      {showModalChargeDetails && <ModalChargesDetails />}
    </div>
  );
};
