import { useCallback, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import { getItem } from "../Utils/storage";

export const useMyContextProvider = () => {
  const navigate = useNavigate();
  const [asideSelected, setAsideSelected] = useState();
  const [showModalOptions, setShowModalOptions] = useState(false);
  const [showModalEditProfile, setShowModalEditProfile] = useState(false);
  const [showModalEditProfileSuccess, setShowModalEditProfileSuccess] =
    useState(false);
  const [showModalRegisterCustomer, setShowModalRegisterCustomer] =
    useState(false);
  const [form, setForm] = useState({});
  const [currentUser, setCurrentUser] = useState({});
  const [currentUserNameAbbreviation, setCurrentUserNameAbbreviation] =
    useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errorMessageName, setErrorMessageName] = useState("");
  const [errorMessageEmail, setErrorMessageEmail] = useState("");
  const [errorMessageCpf, setErrorMessageCpf] = useState("");
  const [errorMessagePhone, setErrorMessagePhone] = useState("");
  const [errorMessagePassword, setErrorMessagePassword] = useState("");
  const [errorMessageCep, setErrorMessageCep] = useState("");

  const [firstStepFinished, setFirstStepFinished] = useState(false);
  const [secondStepFinished, setSecondStepFinished] = useState(false);
  const [clientsList, setClientsList] = useState([]);

  const [clientData, setClientData] = useState({});
  const [chargeData, setChargeData] = useState({});
  const [showModalAddCharge, setShowModalAddCharge] = useState(false);
  const chargeId = Number(getItem("charge_id"));

  const [showPopup, setShowPopup] = useState(false);

  const [allCharges, setAllCharges] = useState([]);
  const [token, setToken] = useState(() => getItem("token"));
  const headers = useMemo(
    () => (token ? { Authorization: "Bearer " + token } : {}),
    [token]
  );

  const [clientChargesData, setClientChargesData] = useState([]);
  const [showModalDeleteCharge, setShowModalDeleteCharge] = useState(false);

  const [popUpMsg, setPopUpMsg] = useState("");

  const [clientName, setClientName] = useState("");

  const [showModalChargeDetails, setShowModalChargeDetails] = useState(false);

  const [modalChargeDetailsData, setModalChargeDetailsData] = useState({});

  const [modalType, setModalType] = useState("register");
  const [popupType, setPopupType] = useState("success");
  const [localClients, setlocalClients] = useState([]);
  const [localCharges, setLocalCharges] = useState([]);

  const [showOnlyFilteredCharges, setshowOnlyFilteredCharges] = useState(false);
  const [showOnlyFilteredClients, setshowOnlyFilteredClients] = useState(false)
  const setAllErrorMessagesVoid = useCallback(() => {
    setErrorMessageName("");
    setErrorMessageEmail("");
    setErrorMessageCpf("");
    setErrorMessagePhone("");
    setErrorMessagePassword("");
    setErrorMessageCep("");
  }, []);

  const getAllCharges = useCallback(async () => {
    try {
      if (!token) return;
      if (showOnlyFilteredCharges) {
        return;
      }
      const { data } = await api.get("/charges", { headers });
      setAllCharges([...data]);
      setLocalCharges([...data]);
    } catch (error) {
      console.log(error);
    }
  }, [headers, showOnlyFilteredCharges, token]);
  const getAllClients = useCallback(async () => {
    if (!token || showOnlyFilteredClients) return;
    try {
      const { data } = await api.get("/clients", {
        headers,
      });
      const filteredClients = [
        ...new Map(data.map((item) => [item["id"], item])).values(),
      ];
      setClientsList([...filteredClients]);
      setlocalClients([...filteredClients]);
    } catch (error) {
      console.log(error);
    }
  }, [headers, showOnlyFilteredClients, token]);
  const getCustomerById = useCallback(async () => {
    const selectedClientId = Number(getItem("client_id"));
    if (!token || !selectedClientId) return;
    const { data } = await api.get("/clients/" + selectedClientId, { headers });
    setClientData(data);
  }, [headers, token]);

  const getAllCustomerCharges = useCallback(async () => {
    try {
      const selectedClientId = Number(getItem("client_id"));
      if (!token || !selectedClientId) return;
      const { data } = await api.get("/charges", { headers });
      const localChargesOfUniqueUser = data.filter((charge) => {
        return charge.client_id === selectedClientId;
      });
      setClientChargesData([...localChargesOfUniqueUser]);
    } catch (error) {
      console.log(error);
    }
  }, [headers, token]);
  const formatValues = useCallback((v) => {
    let localValues = v;

    localValues = localValues + "";
    localValues = parseInt(localValues.replace(/[\D]+/g, ""));
    localValues = localValues + "";
    localValues = localValues.replace(/([0-9]{2})$/g, ",$1");
    if (localValues.length > 6) {
      localValues = localValues.replace(/([0-9]{3}),([0-9]{2}$)/g, ".$1,$2");
    }
    return localValues;
  }, []);

  return {
    navigate,
    asideSelected,
    setAsideSelected,
    showModalOptions,
    setShowModalOptions,
    showModalEditProfile,
    setShowModalEditProfile,
    showModalEditProfileSuccess,
    setShowModalEditProfileSuccess,
    showModalRegisterCustomer,
    setShowModalRegisterCustomer,
    currentUser,
    setCurrentUser,
    form,
    setForm,
    currentUserNameAbbreviation,
    setCurrentUserNameAbbreviation,
    token,
    setToken,
    headers,
    showPassword,
    setShowPassword,
    showConfirmPassword,
    setShowConfirmPassword,
    errorMessageName,
    setErrorMessageName,
    errorMessageEmail,
    setErrorMessageEmail,
    errorMessageCpf,
    setErrorMessageCpf,
    errorMessagePhone,
    setErrorMessagePhone,
    errorMessagePassword,
    setErrorMessagePassword,
    errorMessageCep,
    setErrorMessageCep,

    firstStepFinished,
    setFirstStepFinished,
    secondStepFinished,
    setSecondStepFinished,

    showModalAddCharge,
    setShowModalAddCharge,

    clientsList,
    setClientsList,

    clientData,
    setClientData,
    chargeData,
    setChargeData,

    showPopup,
    setShowPopup,
    popUpMsg,
    setPopUpMsg,

    clientChargesData,
    setClientChargesData,

    allCharges,
    setAllCharges,
    showModalDeleteCharge,
    setShowModalDeleteCharge,

    chargeId,

    clientName,
    setClientName,

    showModalChargeDetails,
    setShowModalChargeDetails,

    modalChargeDetailsData,
    setModalChargeDetailsData,

    modalType,
    setModalType,

    localClients,
    setlocalClients,
    localCharges,
    setLocalCharges,

    getAllCharges,
    getAllClients,
    getAllCustomerCharges,
    getCustomerById,

    setshowOnlyFilteredCharges,
    popupType,
    setPopupType,

    setAllErrorMessagesVoid,
    formatValues,

    showOnlyFilteredClients, 
    setshowOnlyFilteredClients
  };
};
