import { useEffect, useState } from "react";
import ChargesPaidIcon from "../../Assets/Home_Charges_Paid.svg";
import ChargesPenddingIcon from "../../Assets/Home_Charges_Pendding.svg";
import DelinquentCustomer from "../../Assets/Home_Delinquent_Customer.svg";
import NiceCustomer from "../../Assets/Home_Nice_Customer.svg";
import OverdueChargesIcon from "../../Assets/Home_Overdue_Charges.svg";

import { Aside } from "../../Components/Aside";
import { ExpiredChargesCard } from "../../Components/Cards/ExpiredChargesCard";
import { HighCard } from "../../Components/Cards/HighCard";
import { InDebtClientsCard } from "../../Components/Cards/InDebtClientsCard";
import { LargeCard } from "../../Components/Cards/LargeCard";
import { PaidChargesCard } from "../../Components/Cards/PaidChargesCard";
import { RegularClientsCard } from "../../Components/Cards/RegularClientsCard";
import { SmallCard } from "../../Components/Cards/SmallCard";
import { ToCollectChargesCard } from "../../Components/Cards/ToCollectChargesCard";
import { Header } from "../../Components/Header";
import { useMyContext } from "../../Hooks/useMyContext";
import api from "../../services/api";
import { currentDateFormatted } from "../../Utils/date";
import "./styles.css";

export const Home = () => {
  const { headers, clientsList, getAllClients } = useMyContext();
  const [paidClients, setPaidClients] = useState([]);
  const [sumPaidClientsCharges, setSumPaidClientsCharges] = useState(0);
  const [expiredClients, setExpiredClients] = useState([]);
  const [sumExpiredClients, setSumExpiredClients] = useState(0);
  const [toCollectClients, setToCollectClients] = useState([]);
  const [sumToCollectClients, setSumToCollectClients] = useState(0);
  const currentDate = new Date();
  const [paidClientsList, setPaidClientsList] = useState([])
  const [expiredClientsList, setExpiredClientsList] = useState([])
  useEffect(() => {
    const getAllCharges = async () => {
      let paidSum = 0;
      let expiredSum = 0;
      let toCollectSum = 0;
      try {
        const { data } = await api.get("/charges", { headers });
        const onlyPaidClients = data.filter((charge) => {
          return charge.status === "Pago";
        });
        setPaidClients([...onlyPaidClients]);
        for (const charge of onlyPaidClients) {
          paidSum += Number(charge.value)/100;
        }
        setSumPaidClientsCharges(paidSum);

        const onlyExpiredCharges = data.filter((charge) => {
          return (
            charge.status === "Pendente" &&
            new Date(charge.expired_date) < currentDate
          );
        });
        setExpiredClients([...onlyExpiredCharges]);
        for (const charge of onlyExpiredCharges) {
          expiredSum += Number(charge.value)/100;
        }
        setSumExpiredClients(expiredSum);

        const onlyToCollectClients = data.filter((charge) => {
          return (
            charge.status === "Pendente" &&
            new Date(charge.expired_date) > currentDate
          );
        });
        setToCollectClients([...onlyToCollectClients]);
        for (const charge of onlyToCollectClients) {
          toCollectSum += Number(charge.value)/100;
        }
        setSumToCollectClients(toCollectSum);
      } catch (error) {
        console.log(error);
      }
    };
    getAllCharges()
  }, [])


  useEffect(() => {
    getAllClients()
  }, [])

  useEffect(() => {
    const onlyPaidClients = clientsList.filter((clients) => {
      if (clients.charges.length > 0) {
        return clients.charges.every((charge) => charge.status === "Pago")
      }
    })
    setPaidClientsList(onlyPaidClients);

    const onlyExpiredClients = clientsList.filter((clients) => {
      if (clients.charges.length > 0) {
        return clients.charges.some((charge) => charge.status === "Pendente" && new Date(charge.expired_date)<currentDate)
      }
    })
    console.log(onlyExpiredClients);
    setExpiredClientsList([...onlyExpiredClients])
  }, [clientsList])

  return (
    <div className="container-home">
      <Aside page={"home"} />
      <div className="home-right">
        <Header page={"home"} />
        <main className="container-main">
          <div className="container-one">
            <SmallCard
              type={"paid"}
              image={ChargesPaidIcon}
              title={"Cobranças Pagas"}
              value={sumPaidClientsCharges}
            />
            <SmallCard
              type={"overdue"}
              image={OverdueChargesIcon}
              title={"Cobranças Vencidas"}
              value={sumExpiredClients}
            />
            <SmallCard
              type={"pendding"}
              image={ChargesPenddingIcon}
              title={"Cobranças Previstas"}
              value={sumToCollectClients}
            />
          </div>

          <div className="container-two">
            <PaidChargesCard
              paidClients={paidClients}
              chargeCount={`0${paidClients.length}`}
            />
            <ExpiredChargesCard
              expiredClients={expiredClients}
              chargeCount={`0${expiredClients.length}`}
            />
            <ToCollectChargesCard
              toCollectClients={toCollectClients}
              chargeCount={`0${toCollectClients.length}`}
            />
          </div>

          <div className="container-three">
            <InDebtClientsCard
              image={DelinquentCustomer}
              chargeCount={`0${expiredClients.length}`}
              expiredClients={expiredClients}
              expiredClientsList = {expiredClientsList}
            />

            <RegularClientsCard
              image={NiceCustomer}
              chargeCount={`0${paidClientsList.length}`}
              paidClientsList={paidClientsList}
            />
          </div>
        </main>
      </div>
    </div>
  );
};
