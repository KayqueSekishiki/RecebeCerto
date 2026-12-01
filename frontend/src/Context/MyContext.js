import { createContext } from "react";
import { useMyContextProvider } from "../Hooks/useMyContextProvider";

export const MyContext = createContext({});

export const MyContextProvider = (props) => {
  const valuesProviders = useMyContextProvider();

  return (
    <MyContext.Provider value={valuesProviders}>
      {props.children}
    </MyContext.Provider>
  );
};
