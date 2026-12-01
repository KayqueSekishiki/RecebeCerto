import { useMyContext } from "../../../Hooks/useMyContext";

export const ToCollectChargesCard = ({ chargeCount, toCollectClients }) => {
  const { navigate, setAllCharges, setshowOnlyFilteredCharges, formatValues } =
    useMyContext();

  const showOnlyToCollectClients = () => {
    navigate("/cobrancas");
    setshowOnlyFilteredCharges(true);
    setAllCharges([...toCollectClients]);
  };
  return (
    <div className="high-card">
      <div className="high-card-header">
        <span className="title">Cobranças Pagas</span>
        <span className={`charges-count charges-count-pendding`}>
          {chargeCount}
        </span>
      </div>
      <div className="high-card-subheader">
        <div className="slot">Clientes</div>
        <div className="slot">ID da cob.</div>
        <div className="slot">Valor</div>
      </div>
      {toCollectClients.map((charge, i) => {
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
        onClick={() => showOnlyToCollectClients()}
      >
        Ver todos
      </button>
    </div>
  );
};
