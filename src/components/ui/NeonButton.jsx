import { motion } from "framer-motion";

export default function NeonButton({ children }) {
  return (
    <motion.button
      className="neon-button"
      whileHover={{
        scale: 1.1,
        boxShadow: "0 0 25px #00e5ff",
      }}
      whileTap={{ scale: 0.95 }}
    >
      {children}
    </motion.button>
  );
}
