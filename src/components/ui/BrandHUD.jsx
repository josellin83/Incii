import { motion } from "framer-motion";
import './BrandHUD.css'

export default function BrandHUD({ logo, name = "INCII" }) {
  return (
    <motion.div
      className="brand-hud"
      initial={{ opacity: 0, x: -40 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 1 }}
    >
      <img src={logo} alt={name} />
      <span>{name}</span>
    </motion.div>
  );
}
