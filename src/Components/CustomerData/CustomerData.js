import EditIcon from "../../Assets/Header_Modal_Edit_Button.svg";
import { useMyContext } from "../../Hooks/useMyContext";
export const CustomerData = () => {
  const {
    showModalRegisterCustomer,
    setShowModalRegisterCustomer,
    clientData,
  } = useMyContext();

  return (
    <div className="customer-data-small-card">
      <div className="small-card-header">
        <span>Dados do cliente</span>
        <div
          id="edit-customer-btn"
          className="edit-costumer-container-btn"
          onClick={(e) => {
            setShowModalRegisterCustomer(!showModalRegisterCustomer);
          }}
        >
          <img alt="" src={EditIcon} />
          <span>Editar Cliente</span>
        </div>
      </div>

      <div className="small-card-first-row">
        <strong className="big">E-mail</strong>
        <strong className="normal">Telefone</strong>
        <strong className="normal cpf">CPF</strong>
      </div>
      <div className="small-card-second-row">
        <p className="big">{clientData.email}</p>
        <p className="normal">{clientData.phone}</p>
        <p className="normal cpf">{clientData.cpf}</p>
      </div>

      <div className="small-card-third-row">
        <strong className="large">Endereço</strong>
        <strong className="larger">Bairro</strong>
        <strong className="medium">Complemento</strong>
        <strong className="medium">CEP</strong>
        <strong className="medium">Cidade</strong>
        <strong className="mini">UF</strong>
      </div>
      <div className="small-card-fourth-body">
        <div className="small-card-fourth-row">
          <p className="large">{clientData.address}</p>
          <p className="larger">{clientData.neighborhood}</p>
          <p className="medium">{clientData.complement}</p>
          <p className="medium">{clientData.cep}</p>
          <p className="medium">{clientData.city}</p>
          <p className="mini">{clientData.uf}</p>
        </div>
      </div>
    </div>
  );
};
