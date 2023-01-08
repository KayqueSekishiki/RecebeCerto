import FinishedIcon from "../../Assets/Login_Step_Past.svg";
import { useMyContext } from "../../Hooks/useMyContext";
export const FinishedSignUpBox = () => {
  const { navigate, setFirstStepFinished } = useMyContext();

  const goToLogin = ()=>{
    navigate("/");
    setFirstStepFinished(false)
  }
  return (
    <>
      <div className="container-finished-box">
        <img src={FinishedIcon} alt="icone de processo finalizado" />
        <h2>Cadastro realizado com sucesso!</h2>
      </div>
      <button className="btn-finished-box" onClick={() => goToLogin()}>
        Ir para Login
      </button>
    </>
  );
};
