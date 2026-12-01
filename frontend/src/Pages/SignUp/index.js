import GreenLateralBar from "../../Assets/Green_Horizontal_Progress_Bar.svg";
import GreyLateralBar from "../../Assets/Grey_Horizontal_Progress_Bar.svg";
import { FinishedSignUpBox } from "../../Components/FinishedSignupBox/FinishedSignupBox";
import { SignUpForm } from "../../Components/SignUpForm/SignUpForm";
import { Stepper } from "../../Components/Stepper/Stepper";
import { useMyContext } from "../../Hooks/useMyContext";
import "./styles.css";

export const SignUp = () => {
  const { firstStepFinished, secondStepFinished } = useMyContext();

  return (
    <main className="container-signup">
      <div className="container-left">
        <Stepper />
      </div>
      <div className="container-right">
        {firstStepFinished && secondStepFinished ? (
          <FinishedSignUpBox />
        ) : (
          <>
            <div className="container-form-title">
              <h1>
                {!firstStepFinished
                  ? "Adicione seus dados"
                  : "Escolha uma senha"}
              </h1>
            </div>
            <SignUpForm />
          </>
        )}
        <div className="horizontal-progress">
          <img src={GreenLateralBar} alt="linha cinza"></img>
          <img
            src={!firstStepFinished ? GreyLateralBar : GreenLateralBar}
            alt="linha cinza"
          ></img>
          <img
            src={!secondStepFinished ? GreyLateralBar : GreenLateralBar}
            alt="linha cinza"
          ></img>
        </div>
      </div>
    </main>
  );
};
