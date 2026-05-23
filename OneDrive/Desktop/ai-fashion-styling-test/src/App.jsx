import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/auth/Login";
import Signup from "./pages/auth/Signup";
import ForgotPassword from "./pages/auth/ForgotPassword";
import Dashboard from "./pages/admin/Dashboard";


function App() {
  return (
    <BrowserRouter>

      <Routes>


        <Route path="/" element={<Login />} />
        <Route path="/auth/login" element={<Login />} />


        <Route path="/auth/signup" element={<Signup />} />


        <Route
          path="/auth/forgot-password"
          element={<ForgotPassword />}
        />


        <Route path="/dashboard" element={<Dashboard />} />

       


      </Routes>

    </BrowserRouter>
  );
}

export default App;