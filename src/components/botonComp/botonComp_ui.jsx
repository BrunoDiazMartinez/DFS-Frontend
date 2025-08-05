// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import "./botonComp_styles.scss";

function BotonComp({ children, type = "button", onClick, className = "", ...props }) {
  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.97 }}
      type={type}
      className={`btn-main ${className}`}
      onClick={onClick}
      {...props}
    >
      {children}
    </motion.button>
  );
}

export default BotonComp;