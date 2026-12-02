import "./styles.css";
import ChargeIcon from "../../../Assets/Aside_Charges_Gray.svg";
import Close from "../../../Assets/Modal_Close.svg";
import { useMyContext } from "../../../Hooks/useMyContext";
import { compareDateStatus, currentDateFormatted } from "../../../Utils/date";
export const ModalChargesDetails = ()=>{
    const {setShowModalChargeDetails, modalChargeDetailsData} = useMyContext()
    return(
        <div className="modal-charges-details">
            <div className="modal-charges-details-card">
                <div className="charges-details-card-header">
                    <img className="icon" src={ChargeIcon} alt="" />
                    <h2>Detalhe da Cobrança</h2>
                    <img className="charge-details-close-btn" src={Close} alt="Fechar detalhes da cobrança" onClick={()=>setShowModalChargeDetails(false)}/>
                </div>

                <div className="card-body">

                    <div className="container-name-details">
                        <strong>Nome</strong>
                        <p>{modalChargeDetailsData.name}</p>
                    </div>

                    <div className="container-description-details">
                        <strong>Descrição</strong>
                        <p>{modalChargeDetailsData.description}</p>
                    </div>

                    <div className="container-expired-and-value">
                        <div className="container-expired-date">
                            <strong>Vencimento</strong>
                            <p>{currentDateFormatted(modalChargeDetailsData.expired_date)}</p>
                        </div>
                        <div className="container-value">
                            <strong>Valor</strong>
                            <p>R$ {parseInt(modalChargeDetailsData.value/100).toFixed(2).replace(".", ",")}</p>
                        </div>
                    </div>

                    <div className="container-id-and-status">
                        <div className="container-id">
                            <strong>ID Cobrança</strong>
                            <p>{modalChargeDetailsData.id}</p>
                        </div>
                        <div className="container-status">
                            <strong>Status</strong>
                            {modalChargeDetailsData.status === "Pago" ? (
                          <p className="status-all status--paid">Pago</p>
                        ) : compareDateStatus(modalChargeDetailsData.expired_date) ===
                          "Vencida" ? (
                          <p className="status-all status--overdue">
                            Vencida
                          </p>
                        ) : (
                          compareDateStatus(modalChargeDetailsData.expired_date) ===
                            "Pendente" && (
                            <p className="status-all status--pending">
                              Pendente
                            </p>
                          )
                        )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
