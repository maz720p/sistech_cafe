"use client";

import { motion } from "framer-motion";

interface SectionTitleProps {
  title: string;
  subtitle?: string;
  centered?: boolean;
}

export default function SectionTitle({
  title,
  subtitle,
  centered = true,
}: SectionTitleProps) {
  return (
    <motion.div
      className={`flex flex-col gap-3 ${centered ? "items-center text-center" : ""}`}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      <h2
        style={{
          fontFamily: "Poppins, sans-serif",
          fontWeight: 700,
          fontSize: "clamp(28px, 4vw, 40px)",
          color: "#FF74B1",
        }}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          style={{
            fontFamily: "Poppins, sans-serif",
            color: "#464545",
            fontSize: "14px",
            maxWidth: "520px",
            lineHeight: 1.8,
          }}
        >
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
