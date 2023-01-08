import { useMyContext } from "../../../Hooks/useMyContext";
import "./styles.css";

export const PaidChargesCard = ({ chargeCount, paidClients }) => {
  const { navigate, setAllCharges, setshowOnlyFilteredCharges, formatValues } =
    useMyContext();

  const showOnlyPaidCharges = () => {
    navigate("/cobrancas");
    setshowOnlyFilteredCharges(true);
    setAllCharges([...paidClients]);
  };
  return (
    <div className="high-card">
      <div className="high-card-header">
        <span className="title">Cobranças Pagas</span>
        <span className={`charges-count charges-count-paid`}>
          {chargeCount}
        </span>
      </div>
      <div className="high-card-subheader">
        <div className="slot">Clientes</div>
        <div className="slot">ID da cob.</div>
        <div className="slot">Valor</div>
      </div>
      {paidClients.map((charge, i) => {
        return (
          <div className="client" key={i}>
            <div className="slot">{charge.name}</div>
            <div className="slot">{charge.id}</div>
            <div className="slot">R$ {formatValues(charge.value)}</div>
          </div>
        );
      })}
      <button
        className="high-card-button"
        onClick={() => showOnlyPaidCharges()}
      >
        Ver todos
      </button>
    </div>
  );
};
