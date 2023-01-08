import { useEffect } from "react";
import { useMyContext } from "../../../Hooks/useMyContext";
import "./styles.css";

export const InDebtClientsCard = ({ image, chargeCount, expiredClients
}) => {
const{navigate, setClientsList, clienstList, setshowOnlyFilteredClients, expiredClientsList} = useMyContext()


  const showOnlyInDebtClients = ()=>{
    navigate("/clientes")
    setshowOnlyFilteredClients(true)
}

  return (
    <div className="large-card">
      <div className="large-card-header">
        <div className="box-right">
          <img className="image" src={image} alt="Clientes Inadiplentes" />
          <span className="title">Clientes Inadiplentes</span>
        </div>
        <span className={`charges-count charges-count-overdue`}>
          {chargeCount}
        </span>
      </div>
      <div className="large-card-subheader">
        <div className="slot">Clientes</div>
        <div className="slot">ID da cob.</div>
        <div className="slot">Valor</div>
      </div>

      {expiredClients?.map((client) => {
        return (
          <div className="client" key={client.id}>
            <div className="slot">{client.name}</div>
            <div className="slot">{client.id}</div>
            <div className="slot">R$ {parseInt(client.value/100).toFixed(2).replace(".", ",")}</div>
          </div>
        )
      })}

      <button className="large-card-button" onClick={()=>showOnlyInDebtClients()}>Ver todos</button>
    </div>
  );
};
