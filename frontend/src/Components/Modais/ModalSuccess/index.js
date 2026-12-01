import Success from "../../../Assets/Success_Icon.svg";
import { useMyContext } from "../../../Hooks/useMyContext";

import "./styles.css";
export default function ModalSuccess() {
  const { showModalEditProfileSuccess, setShowModalEditProfileSuccess } =
    useMyContext();

  return (
    <div
      className="modal-success"
      onClick={() =>
        setShowModalEditProfileSuccess(!showModalEditProfileSuccess)
      }
    >
      <div className="modal-success-container">
        <img className="success" src={Success} alt="Sucesso" />
        <h1 className="title">Cadastro alterado com sucesso!</h1>
      </div>
    </div>
  );
}
