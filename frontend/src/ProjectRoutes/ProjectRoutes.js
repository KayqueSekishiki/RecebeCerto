import { Home } from "../Pages/Home/index.js";
import { Login } from "../Pages/Login/index.js";
import { Routes, Route, Navigate, Outlet } from "react-router-dom";
import { getItem } from "../Utils/storage";
import { SignUp } from "../Pages/SignUp/index.js";
import { Customers } from "../Pages/Customers/index.js";
import { CustomerDetails } from "../Pages/CustomersDetails/index.js";
import { Charges } from "../Pages/Charges/index.js";
import { Reports } from "../Pages/Reports/index.js";
const ProtectedRoutes = ({ redirectTo }) => {
  let isAuthenticated = getItem("token");
  return isAuthenticated ? <Outlet /> : <Navigate to={redirectTo} />;
};

export const ProjectRoutes = () => {
  return (
    <main>
      <Routes>
        <Route path="" element={<Login />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<SignUp />}></Route>

        <Route element={<ProtectedRoutes redirectTo={"/login"} />}>
          <Route path="/home" element={<Home />} />
          <Route path="/clientes" element={<Customers />} />
          <Route path="/clientes/details" element={<CustomerDetails />} />
          <Route path="/cobrancas" element={<Charges />} />
          <Route path="/relatorios" element={<Reports />} />
        </Route>
      </Routes>
    </main>
  );
};
