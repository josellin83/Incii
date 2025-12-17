import { motion, AnimatePresence } from "framer-motion";

/**
 * SceneWrapper
 * - Controls how a section ENTERS and EXITS
 * - Supports vertical (up/down) and horizontal (left/right) movement
 */
const variants = {
  vertical: {
    enter: {
      y: "100%",
      opacity: 0,
    },
    center: {
      y: 0,
      opacity: 1,
    },
    exit: {
      y: "-100%",
      opacity: 0,
    },
  },
  horizontal: {
    enter: {
      x: "100%",
      opacity: 0,
    },
    center: {
      x: 0,
      opacity: 1,
    },
    exit: {
      x: "-100%",
      opacity: 0,
    },
  },
};

export default function SceneWrapper({
  children,
  index,
  current,
  direction = "vertical",
}) {
  return (
    <AnimatePresence mode="wait">
      {index === current && (
        <motion.div
          key={index}
          variants={variants[direction]}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{
            duration: 1.2,
            ease: "easeInOut",
          }}
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100vh",
          }}
        >
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
