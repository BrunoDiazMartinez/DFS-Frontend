// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import { FaHeart } from "react-icons/fa";
import { useLoginForm } from "./login_dm";
import BotonComp from "../../components/botonComp/botonComp_ui";
import "./login_styles.scss";

function LoginUI() {
  const {
    email,
    setEmail,
    password,
    setPassword,
    handleLogin,
  } = useLoginForm();

  return (
    <div className="login-container">
      <motion.div
        className="login-card"
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h1 className="title">
          <FaHeart color="#ff6b81" /> Bienvenido al Amor{" "}
          <FaHeart color="#ff6b81" />
        </h1>
        <p className="subtitle">Conecta con nuevas amistades</p>
        <form onSubmit={handleLogin}>
          <input
            type="text"
            placeholder="Grupo"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            type="text"
            placeholder="Nombre"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <BotonComp type="submit">Iniciar sesión</BotonComp>
        </form>
      </motion.div>
    </div>
  );
}

export default LoginUI;