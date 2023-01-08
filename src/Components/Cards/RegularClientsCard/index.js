import { useMyContext } from "../../../Hooks/useMyContext";

export const RegularClientsCard = ({ image, chargeCount, paidClientsList
}) => {
    const{navigate} = useMyContext()
    return (
        <div className="large-card">
            <div className="large-card-header">
                <div className="box-right">
                    <img className="image" src={image} alt="Clientes em dia" />
                    <span className="title">Clientes em dia</span>
                </div>
                <span className={`charges-count charges-count-paid`}>
                    {chargeCount}
                </span>
            </div>
            <div className="large-card-subheader">
                <div className="slot">Clientes</div>
                <div className="slot">ID da cob.</div>
                <div className="slot">Valor</div>
            </div>

            {paidClientsList?.map((client) => {
                return client.charges.map((charge) => {
                    return (
                        <div className="client" key={client.id}>
                            <div className="slot">{client.name}</div>
                            <div className="slot">{charge.id}</div>
                            <div className="slot">R$ {parseInt(charge.value/100).toFixed(2).replace(".", ",")}</div>
                        </div>
                    )
                })

            })}

            <button className="large-card-button" onClick={()=>navigate("/clientes")}>Ver todos</button>
        </div>
    );
};
