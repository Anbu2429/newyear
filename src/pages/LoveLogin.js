
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { FaHeart, FaArrowLeft } from "react-icons/fa";
import "./LoveLogin.css";

const hearts = Array.from({ length: 25 }, (_, i) => ({
  id: i,
  left: `${(i * 37) % 100}%`,
  delay: (i % 8) * 0.6,
  duration: 5 + (i % 5),
  size: 14 + (i % 4) * 8,
}));

function LoveLogin() {
  const navigate = useNavigate();
  const [showDeadEnd, setShowDeadEnd] = useState(false);

  return (
    <div className="love-page">

      {/* Flying hearts background */}
      <div className="hearts-background">
        {hearts.map((heart) => (
          <motion.div
            key={heart.id}
            className="floating-heart"
            style={{
              left: heart.left,
              fontSize: heart.size,
            }}
            initial={{ y: "110vh", opacity: 0 }}
            animate={{
              y: "-15vh",
              opacity: [0, 1, 0.8, 0],
              rotate: [0, 20, -20, 0],
            }}
            transition={{
              duration: heart.duration,
              repeat: Infinity,
              delay: heart.delay,
              ease: "linear",
            }}
          >
            ♥
          </motion.div>
        ))}
      </div>

      <AnimatePresence mode="wait">
        {!showDeadEnd ? (
          <motion.div
            key="love-question"
            className="love-card"
            initial={{ opacity: 0, scale: 0.7, y: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.7 }}
            transition={{ duration: 0.7 }}
          >
            <motion.div
              className="main-heart"
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              <FaHeart />
            </motion.div>

            <h1>Welcome, My Dear Love ❤️</h1>

            <p className="love-subtitle">
              Heyyy my little kuttypisasu! 🥹
            </p>

            <div className="love-divider">
              💗 ✨ 💗
            </div>

            <h2>
              Will you come with me into the New Year? 🥺
            </h2>

            <p className="question-description">
              One more year, countless memories,
              endless smiles and a lifetime of love...
              Will you? 💕
            </p>

            <div className="button-group">
              <motion.button
                className="yes-button"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => navigate("/love-message")}
              >
                YES! ❤️
              </motion.button>

              <motion.button
                className="no-button"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setShowDeadEnd(true)}
              >
                NO 🙈
              </motion.button>
            </div>

            <p className="bottom-message">
              Made with endless love, just for you 💌
            </p>
          </motion.div>
        ) : (
          <motion.div
            key="dead-end"
            className="deadend-card"
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.7 }}
          >
            <div className="road-scene">
              <div className="road-sky">🌤️</div>
              <div className="road-hills">🌳 🌲 🌳</div>

              <div className="dead-road">
                <div className="road-line" />
              </div>

              <div className="road-sign">
                <span>🚫</span>
                <strong>DEAD END</strong>
              </div>
            </div>

            <h1>OOPS! WRONG WAY! 😂</h1>

            <p className="deadend-message">
              Go back and click the YES dii kuttypisasu! 💗
            </p>

            <p>
              There is no NO option in my little love world! 🥹
            </p>

            <motion.button
              className="yes-button back-button"
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setShowDeadEnd(false)}
            >
              <FaArrowLeft /> Go Back, My Love ❤️
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}

export default LoveLogin;
