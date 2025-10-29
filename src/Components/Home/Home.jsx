import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import img1 from "../../assets/react1.jpeg";
import img2 from "../../assets/react2.jpeg";

export default function Home() {
  const [showFirst, setShowFirst] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setShowFirst((prev) => !prev);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, []);

  return (
    <div
      style={{
        position: "relative",
        height: "100vh",
        width: "100%",
        overflow: "hidden", // يخلي الصورة ما تخرجش برا
      }}
    >
      {/* ✅ الصور المتبدلة */}
      <AnimatePresence mode="wait">
        {showFirst ? (
          <motion.img
            key="img1"
            src={img1}
            alt="Yomna"
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.1 }}
            transition={{ duration: 1 }}
            style={{
              position: "absolute",
              width: "100%",
              height: "100%",
              objectFit: "cover",
            }}
          />
        ) : (
          <motion.img
            key="img2"
            src={img2}
            alt="Another"
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.1 }}
            transition={{ duration: 1 }}
            style={{
              position: "absolute",
              width: "100%",
              height: "100%",
              objectFit: "cover",
            }}
          />
        )}
      </AnimatePresence>

      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "10%",
          transform: "translateY(-50%)",
          textAlign: "left",
          color: "white",
          textShadow: "0px 4px 15px rgba(0,0,0,0.8)",
          maxWidth: "600px",
          overflowY: "auto", // 👈 يسمح بتمرير النص لو طويل
          paddingRight: "10px",
        }}
      >
        <AnimatePresence mode="wait">
          <motion.h1
            key={showFirst ? "text1" : "text2"}
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -40 }}
            transition={{ duration: 0.6 }}
            style={{ fontSize: "3rem", fontWeight: "bold" }}
          >
            {showFirst ? "Hi, I’m Yomna Badr" : "Frontend Developer 💻✨"}
          </motion.h1>
        </AnimatePresence>

        <motion.p
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          style={{
            fontSize: "1.2rem",
            marginTop: "10px",
            lineHeight: "1.6",
          }}
        >
          Crafting modern, responsive web experiences with clean code and
          creative design. Passionate about bringing ideas to life through
          smooth user interfaces and engaging visuals.
        </motion.p>
      </div>
    </div>
  );
}
