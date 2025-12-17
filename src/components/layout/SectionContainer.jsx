import { motion } from "framer-motion";

export default function SectionContainer({ children }) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 80 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, ease: "easeOut" }}
      viewport={{ once: true }}
      className="section"
    >
      {children}
    </motion.section>
  );
}
