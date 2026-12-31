import React, { useRef, useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  FaHeart,
  FaVolumeUp,
  FaVolumeMute,
  FaMobileAlt
} from "react-icons/fa";
import "./LoveMessage.css";

const loveMessage = `
Nee venum... enakku nee mattum dhaan venum! ❤️🥹

En life-la evlo per vandhaalum, en manasukku romba special-ah irukkuradhu nee mattum dhaan.

Unna innum innum nallaa paathukanum, unna ovvoru naalum pudhusa love pannanum. 💗

Un kooda pesura ovvoru nimishamum enakku romba special. Un sirippu paakkumbodhu en manasu automatic-ah happy aagidum.

Nee kooda irukkumbodhu ellaa worries-um marandhu, manasu romba light-ah, peaceful-ah feel aagum. Un presence-e enakku oru special happiness. 🫶🏻

Enakku perusa edhuvum venam dii... nee en kooda irundhaa podhum.

En happiness-la mattum illa, en kashtamaana days-layum nee en pakkathula irukkanum.

Un kooda neraya memories create pannanum, neraya sirikkanum, chinna chinna sandaigal podanum, appuram adha vida azhagaa samaadhaanam aaganum.

Ovvoru New Year-um un kooda celebrate pannanum. Ovvoru birthday-layum unna special-ah feel panna vekkanum.

Namma life-la evlo changes vandhaalum, namma love mattum eppovume azhaga irukkanum. ❤️

Unna love panradhu enakku oru feeling mattum illa... adhu en manasukku romba precious-ah irukkura oru happiness.

Enakku un kooda oru lifetime memories venum. Unna innum neraya love pannanum, innum azhagaa paathukanum.

En kooda iru dii, sariya? Namma rendu perum serndhu namma dreams ellathayum achieve pannanum. 🥹

Nee dhaan en special person, nee dhaan en happiness, nee dhaan enakku romba precious.

I LOVE YOU SOOO MUCHHH,
MY DEAR PONDATIIII! ❤️😘

Always yours... 💗
`;

function LoveMessage() {
  const audioRef = useRef(null);

  const [playing, setPlaying] = useState(false);
  const [vibrating, setVibrating] = useState(false);

  // Correct heartbeat audio path for GitHub Pages
  const heartbeatAudio = `${process.env.PUBLIC_URL}/sounds/heartbeat.mp3`;

  // Heartbeat audio control
  const toggleHeartbeat = async () => {
    const audio = audioRef.current;

    if (!audio) return;

    if (playing) {
      audio.pause();
      setPlaying(false);
    } else {
      try {
        audio.loop = true;
        audio.volume = 0.45;

        await audio.play();
        setPlaying(true);
      } catch (error) {
        console.error("Unable to play heartbeat:", error);
        setPlaying(false);
      }
    }
  };

  // Vibration control
  const toggleVibration = () => {
    if (!("vibrate" in navigator)) {
      alert("Vibration is not supported on this device.");
      return;
    }

    if (vibrating) {
      navigator.vibrate(0);
      setVibrating(false);
    } else {
      navigator.vibrate([200, 150, 200, 150, 350]);
      setVibrating(true);
    }
  };

  // Stop vibration when leaving the page
  useEffect(() => {
    return () => {
      if ("vibrate" in navigator) {
        navigator.vibrate(0);
      }
    };
  }, []);

  return (
    <div className="heartbeat-page">

      {/* Heartbeat audio */}
      <audio
        ref={audioRef}
        src={heartbeatAudio}
        loop
        preload="auto"
        onPause={() => setPlaying(false)}
        onPlay={() => setPlaying(true)}
        onError={() => {
          console.error("Heartbeat audio failed to load:", heartbeatAudio);
          setPlaying(false);
        }}
      />

      {/* Floating stars */}
      <div className="stars">
        {Array.from({ length: 45 }, (_, i) => (
          <span
            key={i}
            style={{
              left: `${(i * 29) % 100}%`,
              top: `${(i * 43) % 100}%`,
              animationDelay: `${(i % 7) * 0.4}s`
            }}
          >
            ✨
          </span>
        ))}
      </div>

      {/* Floating hearts */}
      <div className="floating-hearts">
        {Array.from({ length: 12 }, (_, i) => (
          <span
            key={i}
            style={{
              left: `${(i * 17 + 5) % 100}%`,
              animationDelay: `${i * 1.2}s`,
              animationDuration: `${7 + (i % 4)}s`
            }}
          >
            ❤️
          </span>
        ))}
      </div>

      {/* Large animated background heart */}
      <div className="heart-background">
        <motion.div
          className="big-heart"
          animate={{
            scale: [1, 1.22, 1, 1.15, 1]
          }}
          transition={{
            duration: 1.06,
            repeat: Infinity,
            ease: "easeInOut",
            times: [0, 0.12, 0.22, 0.34, 1]
          }}
        >
          <FaHeart />
        </motion.div>
      </div>

      {/* Main content */}
      <div className="heartbeat-content">

        <motion.div
          className="small-heart"
          animate={{ scale: [1, 1.15, 1] }}
          transition={{
            duration: 1.06,
            repeat: Infinity
          }}
        >
          ❤️
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          My Heart Beats For You ❤️
        </motion.h1>

        <p className="heartbeat-description">
          Every heartbeat has a little message
          just for you... 🥹💗
        </p>

        {/* Audio and vibration buttons */}
        <div className="controls-container">

          <motion.button
            className="sound-button"
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.95 }}
            onClick={toggleHeartbeat}
          >
            {playing ? <FaVolumeUp /> : <FaVolumeMute />}
            {playing ? " Stop Heartbeat" : " Feel My Heart ❤️"}
          </motion.button>

          <motion.button
            className={`vibration-button ${vibrating ? "active" : ""}`}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.95 }}
            onClick={toggleVibration}
          >
            <FaMobileAlt />
            {vibrating
              ? " Stop Vibration"
              : " Feel the Vibration 💗"}
          </motion.button>

        </div>

        {/* Romantic love letter */}
        <motion.div
          className="love-letter"
          initial={{ opacity: 0, y: 45 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 1.4,
            delay: 1
          }}
        >

          <div className="letter-decoration">
            💌
          </div>

          <h2>A Little Message From My Heart</h2>

          <div className="letter-divider">
            <span>♡</span>
          </div>

          <p>{loveMessage}</p>

          <div className="letter-ending">
            Forever With You ❤️
          </div>

        </motion.div>

        <motion.div
          className="bottom-text"
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{
            duration: 2,
            repeat: Infinity
          }}
        >
          Made with all my love, only for you 💗
        </motion.div>

      </div>
    </div>
  );
}

export default LoveMessage;