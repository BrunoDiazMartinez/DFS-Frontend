import { Routes, Route } from "react-router-dom";
import LoginUI from "./pages/login/login_ui";
import AdminUI from "./pages/admin/admin_ui";
import DateUI from "./pages/date/date_ui";
import ResumenUI from "./pages/resumen/resumen_ui";
import { AuthProvider } from "./service/auth/auth.jsx";
import PrivateRoute from "./service/auth/privateRoute.jsx";
import "./App.css";

function App() {
  return (
    <AuthProvider>
      <Routes>
        <Route path="/" element={<LoginUI />} />
        <Route
          path="/admin"
          element={
            <PrivateRoute role="admin">
              <AdminUI />
            </PrivateRoute>
          }
        />
        <Route
          path="/date"
          element={
            <PrivateRoute role="user">
              <DateUI />
            </PrivateRoute>
          }
        />
        <Route path="/resumen" element={
          // <PrivateRoute role="user">
            <ResumenUI />
          // </PrivateRoute>
        } />
      </Routes>
    </AuthProvider>
  );
}

export default App;