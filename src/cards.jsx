import React from "react";
import { motion } from "framer-motion";
export default function Cards({ cards, style }) {
  return (
    <motion.div className="card-container" 
    // style={style}
    style={style}
      initial="hidden"
      animate="visible"
      variants={{
        visible: {
          transition: { staggerChildren: 0.2 }
        }}}
        >
      {cards.map((card) => (
        <motion.div className="card" key={card.image} 
        variants={{
            hidden: { opacity: 0, y: 40 },
            visible: { opacity: 1, y: 0 }
          }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        > 
        <img src={card.image} alt={card.title} /> 
        <h4><b>{card.title}</b></h4> <p>{card.description}</p> </motion.div>
      ))}
    </motion.div>
  );
}
