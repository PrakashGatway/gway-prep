"use client";

import { motion } from "framer-motion";

export function RegistrationRobot() {
  return (
    <motion.img
      src="/home/registration-robot.svg?v=3"
      alt=""
      width={96}
      height={96}
      className="absolute right-[3%] top-[17%] z-30 h-24 w-24"
      animate={{ y: [0, -4, 0] }}
      transition={{ duration: 1.8, ease: "easeInOut", repeat: Infinity }}
    />
  );
}
