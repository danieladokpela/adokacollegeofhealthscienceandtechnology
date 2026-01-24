// src/components/Typewriter.js
import React from "react";
import { motion } from "framer-motion";

/**
 * Typewriter: simple letter-by-letter reveal using framer-motion
 * props:
 *  - text: string to show
 *  - speed: seconds delay between letters (e.g. 0.03)
 *  - className: optional CSS class
 */
export default function Typewriter({ text = "", speed = 0.03, className = "" }) {
  // split into characters (keeps spaces)
  const chars = Array.from(text);

  return (
    <motion.span className={className} aria-label={text}>
      {chars.map((char, i) => (
        <motion.span
          key={i}
          style={{ display: "inline-block", whiteSpace: "pre" }} // preserve spaces
          initial={{ opacity: 0, y: 2 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * speed, duration: 0.08, ease: "easeOut" }}
        >
          {char}
        </motion.span>
      ))}
    </motion.span>
  );
}
