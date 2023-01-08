import { useEffect } from "react";
import Arrow from "../../Assets/Header_Modal_Button.svg";
import Edit from "../../Assets/Header_Modal_Edit_Button.svg";
import Exit from "../../Assets/Header_Modal_Exit_Button.svg";
import Nib from "../../Assets/Header_Modal_Nib.svg";
import { useMyContext } from "../../Hooks/useMyContext";
import api from "../../services/api";
import { removeItem } from "../../Utils/storage";
import ModalEditProfile from "../Modais/ModalEditProfile";
import ModalSuccess from "../Modais/ModalSuccess";
import "./styles.css";

export const Header = ({ page }) => {
  const {
    navigate,
    showModalEditProfile,
    setShowModalEditProfile,
    showModalOptions,
    setShowModalOptions,
    showModalEditProfileSuccess,
    currentUser,
    setCurrentUser,
    currentUserNameAbbreviation,
    setCurrentUserNameAbbreviation,
    token,
    headers,
  } = useMyContext();

  useEffect(() => {
    if (!token) {
      navigate("/login");
    }
  });

  useEffect(() => {
    const getCurrentUser = async () => {
      const { data } = await api.get("/user", {
        headers,
      });
      const { password: _, ...rest } = data[0];
      setCurrentUser(rest);
      const nameAbbreviation = [];
      const words = rest.name.split(" ");

      if (words.length === 1) {
        nameAbbreviation.push(words[0][0].toUpperCase());
      }

      if (words.length === 2) {
        nameAbbreviation.push(words[0][0].toUpperCase());
        nameAbbreviation.push(words[1][0].toUpperCase());
      }

      if (words.length >= 3) {
        nameAbbreviation.push(words[0][0].toUpperCase());
        nameAbbreviation.push(words[words.length - 1][0].toUpperCase());
      }

      setCurrentUserNameAbbreviation(nameAbbreviation);
    };
    getCurrentUser();
  }, []);

  const handleExit = async (e) => {
    e.preventDefault();
    setShowModalOptions(false);
    removeItem("token");
    navigate("/login");
  };

  const handleOptions = () => {
    setShowModalEditProfile(!showModalEditProfile);
    setShowModalOptions(!showModalOptions);
  };

  const homeTitle = (page) => {
    if (page === "home") {
      return "Resumo das cobranças";
    }
    if (page === "customers") {
      return "Clientes";
    }
    if (page === "details") {
      return "Clientes > Detalhes do cliente";
    }

    if (page === "charges") {
      return "Cobranças";
    }
  };

  return (
    <header className="header">
      <span className={`title-${page}`}>{homeTitle(page)}</span>
      <div className="container-info">
        <div className="userAbbreviation">{currentUserNameAbbreviation}</div>
        <span className="username">{currentUser.name}</span>
        <div className="container-header-button">
          <img
            className="header-button"
            src={Arrow}
            alt="Expandir Opções"
            onClick={() => setShowModalOptions(!showModalOptions)}
          />
          {showModalOptions && (
            <div className="modal-options">
              <img className="modal-options-nib" src={Nib} alt="" />
              <div className="block">
                <img
                  className="block-image-edit"
                  src={Edit}
                  alt="Editar perfil"
                  onClick={handleOptions}
                />
                <span className="block-span">Editar</span>
              </div>
              <div className="block">
                <img
                  className="block-image-exit"
                  src={Exit}
                  alt="Sair da aplicação"
                  onClick={handleExit}
                />
                <span className="block-span">Sair</span>
              </div>
            </div>
          )}
        </div>
      </div>
      {showModalEditProfile && <ModalEditProfile />}
      {showModalEditProfileSuccess && <ModalSuccess />}
    </header>
  );
};
