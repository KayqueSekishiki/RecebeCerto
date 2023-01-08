import "./styles.css";
import CheckSuccess from "../../Assets/Popup_Check_Icon.svg";
import CheckFail from "../../Assets/Popup_Fail_Check_Icon.svg";
import CloseSuccess from "../../Assets/Popup_Close_Button.svg";
import CloseFail from "../../Assets/Popup_Fail_Close_Button.svg";
import { useMyContext } from "../../Hooks/useMyContext";
export const PopUp = ({ type }) => {
  const { popUpMsg, setShowPopup, setPopupType } = useMyContext();

  return (
    <div className={`container-popup ${type === "fail" ? "fail" : "success"}`}>
      <img alt="" src={type === "fail" ? CheckFail : CheckSuccess} />
      <p>{popUpMsg}</p>
      <img
        alt="Fechar Popup!"
        className="close-button"
        src={type === "fail" ? CloseFail : CloseSuccess}
        onClick={() => {
          setShowPopup(false);
          setPopupType("success");
        }}
      />
    </div>
  );
};
