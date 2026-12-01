import FilterIcon from "../../Assets/Clients_Sort.svg";
import EditIcon from "../../Assets/Edit_Icon_Table.svg";
import DeleteIcon from "../../Assets/Delete_Icon.svg";
import { useMyContext } from "../../Hooks/useMyContext";
import { compareDateStatus, currentDateFormatted } from "../../Utils/date";
import { setItem } from "../../Utils/storage";
export const CustomerCharges = () => {
  const {
    setShowModalAddCharge,
    clientChargesData,

    setModalType,
    showModalDeleteCharge,
    setShowModalDeleteCharge,
    formatValues,
  } = useMyContext();

  return (
    <div className="customer-data-small-card big-card">
      <div className="small-card-header">
        <span>Cobranças do Cliente</span>
        <button
          className="edit-costumer-container-btn add-charge"
          onClick={() => {
            setModalType("register");
            setShowModalAddCharge(true);
          }}
        >
          + Nova Cobrança
        </button>
      </div>

      <div className="big-card-table-head">
        <div className="container-title-normal f">
          <img src={FilterIcon} alt="" />
          <strong>ID Cob.</strong>
        </div>
        <div className="container-title-normal a">
          <img src={FilterIcon} alt="" />
          <strong>Data de venc.</strong>
        </div>
        <strong className="m">Valor</strong>
        <strong className="v">Status</strong>
        <strong className="b">Descrição</strong>
        <div className="empty c"></div>
      </div>
      <div className="big-card-table-body">
        {clientChargesData.map((charge) => {
          return (
            <div className="big-card-table-row" key={charge.id}>
              <span className="container-title-normal f center">
                {charge.id}
              </span>
              <span className="container-title-normal a">
                {currentDateFormatted(charge.expired_date)}
              </span>
              <span className="container-title-normal m">
                R$ {formatValues(charge.value)}
              </span>

              {charge.status === "Pago" ? (
                <div className="container-title-normal v status-all status--paid">
                  Pago
                </div>
              ) : compareDateStatus(charge.expired_date) === "Vencida" ? (
                <div className="container-title-normal v status-all status--overdue">
                  Vencida
                </div>
              ) : (
                compareDateStatus(charge.expired_date) === "Pendente" && (
                  <div className="container-title-normal v status-all status--pending">
                    Pendente
                  </div>
                )
              )}

              <span className="container-title-big b descrip">
                {charge.description}
              </span>
              <div className="container-icons c">
                <img
                  src={EditIcon}
                  alt=""
                  onClick={() => {
                    setItem("charge_id", charge.id);
                    setShowModalAddCharge(true);
                    setModalType("edit");
                  }}
                />
                <img
                  src={DeleteIcon}
                  alt=""
                  onClick={() => {
                    setItem("charge_id", charge.id);
                    setShowModalDeleteCharge(!showModalDeleteCharge);
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
