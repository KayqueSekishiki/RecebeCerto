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
  const items = [
    { key: "home", label: "Home", path: "/home", active: homePinkIcon, idle: homeGrayIcon, alt: "Seção Principal" },
    { key: "customers", label: "Clientes", path: "/clientes", active: customersPinkIcon, idle: customersGrayIcon, alt: "Seção de Clientes" },
    { key: "charges", label: "Cobranças", path: "/cobrancas", active: chargesPinkIcon, idle: chargesGrayIcon, alt: "Seção de Cobranças" },
    { key: "reports", label: "Relatórios", path: "/relatorios", alt: "" },
  ];

  return (
    <div>
      <aside className="aside">
        {items.map((item) => (
          <button
            key={item.key}
            type="button"
            className={`aside-block${page === item.key ? " aside-block-active" : ""}`}
            onClick={() => navigate(item.path)}
            aria-current={page === item.key ? "page" : undefined}
          >
            {item.key === "reports" ? (
              <svg className="image" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M4 19V5m0 14h17M7 15l4-4 3 3 6-7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M17 7h3v3" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            ) : (
              <img className="image" src={page === item.key ? item.active : item.idle} alt={item.alt} />
            )}
            <span className={`span-block${page === item.key ? " span-block-selected" : ""}`}>
              {item.label}
            </span>
          </button>
        ))}
      </aside>
      <div className={`aside-section-selected aside-section-${page}`}></div>
    </div>
  );
};
