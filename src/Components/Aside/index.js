import "./styles.css";
import homeGrayIcon from "../../Assets/Aside_Home_Gray.svg";
import homePinkIcon from "../../Assets/Aside_Home_Pink.svg";
import customersGrayIcon from "../../Assets/Aside_Customers_Gray.svg";
import customersPinkIcon from "../../Assets/Aside_Customers_Pink.svg";
import chargesGrayIcon from "../../Assets/Aside_Charges_Gray.svg";
import chargesPinkIcon from "../../Assets/Aside_Charges_Pink.svg";
import { useMyContext } from "../../Hooks/useMyContext";

export const Aside = ({ page }) => {
  const { navigate } = useMyContext();

  return (
    <div>
      <aside className="aside">
        <div className="aside-block" onClick={() => navigate("/home")}>
          <img
            className="image"
            src={page === "home" ? homePinkIcon : homeGrayIcon}
            alt="Seção Principal"
          />
          <span
            className={
              page === "home" ? "span-block span-block-selected" : "span-block"
            }
          >
            Home
          </span>
        </div>
        <div className="aside-block" onClick={() => navigate("/clientes")}>
          <img
            className="image"
            src={page === "customers" ? customersPinkIcon : customersGrayIcon}
            alt="Seção de Clientes "
          />
          <span
            className={
              page === "customers"
                ? "span-block span-block-selected"
                : "span-block"
            }
          >
            Clientes
          </span>
        </div>
        <div className="aside-block" onClick={() => navigate("/cobrancas")}>
          <img
            className="image"
            src={page === "charges" ? chargesPinkIcon : chargesGrayIcon}
            alt="Seção de Cobranças"
          />
          <span
            className={
              page === "charges"
                ? "span-block span-block-selected"
                : "span-block"
            }
          >
            Cobranças
          </span>
        </div>
      </aside>
      <div className={`aside-section-selected aside-section-${page}`}></div>
    </div>
  );
};
