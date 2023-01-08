import "./styles.css";

export const HighCard = ({ type, title, chargeCount, paidClients }) => {
  return (
    <div className="high-card">
      <div className="high-card-header">
        <span className="title">{title}</span>
        <span className={`charges-count charges-count-${type}`}>
          {chargeCount}
        </span>
      </div>
      <div className="high-card-subheader">
        <div className="slot">Clientes</div>
        <div className="slot">ID da cob.</div>
        <div className="slot">Valor</div>
      </div>

      <div className="client">
        <div className="slot">Sara Silva</div>
        <div className="slot">223456787</div>
        <div className="slot">R$ 1000,00</div>
      </div>

      <div className="client">
        <div className="slot">Carlos Prado</div>
        <div className="slot">223456781</div>
        <div className="slot">R$ 400,00</div>
      </div>
      <div className="client">
        <div className="slot">Lara Brito</div>
        <div className="slot">223456781</div>
        <div className="slot">R$ 900,00</div>
      </div>
      <div className="client">
        <div className="slot">Soraia Neves</div>
        <div className="slot">223456787</div>
        <div className="slot">R$ 700,00</div>
      </div>
      <button className="high-card-button">Ver todos</button>
    </div>
  );
};
