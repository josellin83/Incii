import { motion, useMotionValue, useTransform } from "framer-motion";
import { useEffect } from "react";
import './AnimatedText.css'

export default function AnimatedText({
  text,
  depth = 10,
  delay = 0,
  as: Tag = "h1",
}) {
  // Mouse motion values
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Convert mouse position into subtle movement
  const x = useTransform(mouseX, [-0.5, 0.5], [-depth, depth]);
  const y = useTransform(mouseY, [-0.5, 0.5], [-depth, depth]);

  useEffect(() => {
    function handleMouseMove(e) {
      mouseX.set(e.clientX / window.innerWidth - 0.5);
      mouseY.set(e.clientY / window.innerHeight - 0.5);
    }

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY]);

  return (
    <motion.div
      style={{ x, y }}
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -40 }}
      transition={{
        duration: 1,
        delay,
        ease: "easeOut",
      }}
    >
      <Tag className="animated-text">{text}</Tag>
    </motion.div>
  );
}
