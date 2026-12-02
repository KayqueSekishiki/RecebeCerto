import "./styles.css";
import SmallIcon from "../../Assets/Small_Icon_Not_Found.svg";
import BigIcon from "../../Assets/Not_Found_Icons.svg";

export const NotFoundDiv = () => {
    return (
        <div className="not-found">
            <div className="container-small-icon">
                <img src={SmallIcon} className="small-icon" alt="" />
            </div>
            <img src={BigIcon} className="big-icon" alt="" />
            <p className="not-found-text">Nenhum resultado foi encontrado!</p>
            <div className="container-last-text">
                <p>Verifique se a escrita está correta</p>
            </div>
        </div>
    )
}
