import "./App.css";
import { Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Layout from "./components/Layout";
import EmployeeForm from "./pages/EmployeeForm";
import UserTable from "./pages/UserTable";

function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/" element={<Layout />}>
        <Route index element={<Navigate to="/employee" replace />} />
        <Route path="employee" element={<EmployeeForm />} />
        <Route path="users" element={<UserTable />} />
      </Route>
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}

export default App;
