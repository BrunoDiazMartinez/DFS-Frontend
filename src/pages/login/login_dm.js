import { useState } from "react";
import { useAuth } from "../../service/auth/auth.jsx";

export function useLoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const { login } = useAuth();

  const handleLogin = (e) => {
    e.preventDefault();
    const ok = login(email, password);
    if (!ok) setError("Credenciales incorrectas");
  };

  return {
    email,
    setEmail,
    password,
    setPassword,
    handleLogin,
    error,
  };
}