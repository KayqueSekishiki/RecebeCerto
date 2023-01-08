import Close from "../../../Assets/Modal_Close.svg";
import Warning from "../../../Assets/Modal_Charges_Delete.svg";
import { useMyContext } from "../../../Hooks/useMyContext";
import api from "../../../services/api";
import "./styles.css";
import { compareDateStatus } from "../../../Utils/date";

export default function ModalDeleteCharge() {
  const {
    headers,
    chargeId,
    showModalDeleteCharge,
    setShowModalDeleteCharge,
    setPopUpMsg,
    setShowPopup,
    getAllCharges,
    getAllCustomerCharges,
    setPopupType,
  } = useMyContext();

  const handleDelete = async (e) => {
    e.preventDefault();
    try {
      const { data } = await api.get(`/charges/${chargeId}`, { headers });
      if (data[0].status === "Pendente") {
        if (compareDateStatus(data[0].expired_date) === "Pendente") {
          await api.delete(`/charges/${chargeId}`, { headers });
          getAllCharges();
          getAllCustomerCharges();
          setPopUpMsg("Cobrança excluída com sucesso");
          setShowModalDeleteCharge(false);
          setTimeout(() => {
            setShowPopup(true);
          }, 1000);

          setTimeout(() => {
            setShowPopup(false);
          }, 2500);
        } else {
          setPopUpMsg("Esta cobrança não pode ser excluída!");
          setShowModalDeleteCharge(false);
          setTimeout(() => {
            setPopupType("fail");
            setShowPopup(true);
          }, 1000);

          setTimeout(() => {
            setShowPopup(false);
            setPopupType("success");
          }, 2500);
        }
      } else {
        setPopUpMsg("Esta cobrança não pode ser excluída!");
        setShowModalDeleteCharge(false);
        setTimeout(() => {
          setPopupType("fail");
          setShowPopup(true);
        }, 1000);

        setTimeout(() => {
          setShowPopup(false);
          setPopupType("success");
        }, 2500);
      }
    } catch (error) {
      console.log("erro no deletar cobrança", error);
    }
  };

  return (
    <div className="modal-delete-transaction">
      <div className="modal-delete-transaction-container">
        <img
          className="button-close"
          src={Close}
          alt="Fechar"
          onClick={() => setShowModalDeleteCharge(!showModalDeleteCharge)}
        />
        <img className="warning" src={Warning} alt="ALERTA!" />
        <p className="warning-text">
          Tem certeza que deseja excluir esta cobrança?
        </p>
        <div className="warning-buttons">
          <button
            className="button button--no"
            onClick={() => setShowModalDeleteCharge(!showModalDeleteCharge)}
          >
            Não
          </button>
          <button className="button button--yes" onClick={handleDelete}>
            Sim
          </button>
        </div>
      </div>
    </div>
  );
}
