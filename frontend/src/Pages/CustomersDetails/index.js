import { Aside } from "../../Components/Aside";
import { Header } from "../../Components/Header";
import "./styles.css";
import Clients from "../../Assets/Clients_Clients_Icon.svg";
import { CustomerData } from "../../Components/CustomerData/CustomerData";
import { CustomerCharges } from "../../Components/CustomerCharges/CustomerCharges";
import { useMyContext } from "../../Hooks/useMyContext";
import ModalRegisterCustomer from "../../Components/Modais/ModalRegisterCustomer";
import { useEffect } from "react";
import { ModalRegisterTransaction } from "../../Components/Modais/ModalRegisterTransaction";
import { PopUp } from "../../Components/Popup/index.js";
import ModalDeleteCharge from "../../Components/Modais/ModalDeleteCharge";
export const CustomerDetails = () => {
  const {
    showModalRegisterCustomer,
    clientData,
    showModalAddCharge,
    modalType,
    showPopup,
    showModalDeleteCharge,
    popupType,
    getAllCustomerCharges,
    getCustomerById,
  } = useMyContext();

  useEffect(() => {
    getCustomerById();
  }, [getCustomerById]);

  useEffect(() => {
    getAllCustomerCharges();
  }, [getAllCustomerCharges]);

  return (
    <div className="container-customers--details">
      <Aside page={"customers"} />
      <div className="customers--details-right">
        <Header page={"details"} />
        <main className="container-main">
          <div className="container-one">
            <div className="leftside">
              <img className="image" src={Clients} alt="clientes" />
      g        <span className="title">{clientData.name}</span>
            </div>
          </div>
          <CustomerData />
          <CustomerCharges />
        </main>
      </div>
      {showModalDeleteCharge && <ModalDeleteCharge />}
      {showModalRegisterCustomer && <ModalRegisterCustomer type={"edit"} />}
      {showModalAddCharge && <ModalRegisterTransaction type={modalType} />}
      {showPopup && <PopUp type={popupType} />}
    </div>
  );
};
