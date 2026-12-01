import { useContext } from "react";
import { MyContext } from "../Context/MyContext";

export const useMyContext = () => useContext(MyContext);
