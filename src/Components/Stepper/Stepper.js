import GreenCircle from "../../Assets/Login_Step_Present.svg";
import ProgressBar from "../../Assets/Progress_Bar.svg";
import WhiteCircle from "../../Assets/Login_Step_Future.svg";
import StepFinished from "../../Assets/Login_Step_Past.svg";
import { useMyContext } from "../../Hooks/useMyContext";

export function Stepper() {
  const { firstStepFinished, secondStepFinished } = useMyContext;
  return (
    <div className="container-stepper">
      <div className="icons-steps">
        <img
          src={!firstStepFinished ? GreenCircle : StepFinished}
          className="circle"
          alt="circulo verde"
        ></img>
        <img
          src={ProgressBar}
          className="progress-bar"
          alt="barra de progresso"
        ></img>
        {secondStepFinished && firstStepFinished ? (
          <img src={StepFinished} alt="" />
        ) : (
          <img
            src={
              firstStepFinished && !secondStepFinished
                ? GreenCircle
                : WhiteCircle
            }
            className="circle"
            alt="circulo branco"
          ></img>
        )}
        <img
          src={ProgressBar}
          className="progress-bar"
          alt="barra de progresso"
        ></img>
        <img
          src={
            secondStepFinished && firstStepFinished ? StepFinished : WhiteCircle
          }
          className="circle"
          alt="circulo branco"
        ></img>
      </div>
      <div className="text-steps">
        <div className="step">
          <strong>Cadastre-se</strong>
          <p>Por favor, escreva seu nome e e-mail</p>
        </div>
        <div className="step">
          <strong>Escolha uma senha</strong>
          <p>Escolha uma senha segura</p>
        </div>
        <div className="step">
          <strong>Cadastro realizado com sucesso</strong>
          <p>E-mail cadastrado com sucesso</p>
        </div>
      </div>
    </div>
  );
}
