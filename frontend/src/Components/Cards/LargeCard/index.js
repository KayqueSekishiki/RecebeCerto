// import "./styles.css";

// export const LargeCard = ({ image, title, type, chargeCount, expiredClients
// }) => {
//   return (
//     <div className="large-card">
//       <div className="large-card-header">
//         <div className="box-right">
//           <img className="image" src={image} alt={title} />
//           <span className="title">{title}</span>
//         </div>
//         <span className={`charges-count charges-count-${type}`}>
//           {chargeCount}
//         </span>
//       </div>
//       <div className="large-card-subheader">
//         <div className="slot">Clientes</div>
//         <div className="slot">ID da cob.</div>
//         <div className="slot">Valor</div>
//       </div>

//       {expiredClients?.map((client) => {
//         return (
//           <div className="client">
//             <div className="slot">{client.name}</div>
//             <div className="slot">{client.id}</div>
//             <div className="slot">R$ {parseInt(client.value).toFixed(2).replace(".", ",")}</div>
//           </div>
//         )
//       })}

//       <button className="large-card-button">Ver todos</button>
//     </div>
//   );
// };
