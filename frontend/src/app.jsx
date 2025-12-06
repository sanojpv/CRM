import { Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import Customer from "./pages/Customer.jsx";


const isAuthed = () => !!localStorage.getItem("token");

export default function App() {
  return (
    <Routes>
      {/* <Route path="/" element={isAuthed() ? <Navigate to="/register" /> : <Navigate to="/login" />} /> */}
      <Route path="/" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/customer" element={isAuthed() ? <Customer /> : <Navigate to="/login" />} />
    </Routes>
  );
}
