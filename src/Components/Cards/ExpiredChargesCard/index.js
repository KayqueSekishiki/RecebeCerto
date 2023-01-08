import { useMyContext } from "../../../Hooks/useMyContext";

export const ExpiredChargesCard = ({ chargeCount, expiredClients }) => {
  const { navigate, setAllCharges, setshowOnlyFilteredCharges, formatValues } =
    useMyContext();

  const showOnlyExpiredClients = () => {
    navigate("/cobrancas");
    setshowOnlyFilteredCharges(true);
    setAllCharges([...expiredClients]);
  };
  return (
    <div className="high-card">
      <div className="high-card-header">
        <span className="title">Cobranças Vencidas</span>
        <span className={`charges-count charges-count-overdue`}>
          {chargeCount}
        </span>
      </div>
      <div className="high-card-subheader">
        <div className="slot">Clientes</div>
        <div className="slot">ID da cob.</div>
        <div className="slot">Valor</div>
      </div>
      {expiredClients.map((charge, i) => {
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
        onClick={() => showOnlyExpiredClients()}
      >
        Ver todos
      </button>
    </div>
  );
};
