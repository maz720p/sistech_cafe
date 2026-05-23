"use client";

import Image from "next/image";
import { motion } from "framer-motion";

interface PromoCardProps {
  title: string;
  subtitle: string;
  discount: string;
  badge?: string;
  cta: string;
  iconSrc: string;
  index: number;
}

export default function PromoCard({
  title,
  subtitle,
  discount,
  badge,
  cta,
  iconSrc,
  index,
}: PromoCardProps) {
  return (
    <motion.div
      className="relative rounded-2xl overflow-hidden"
      style={{
        background: "linear-gradient(135deg, #FF74B1 0%, #ff9dcb 100%)",
        boxShadow: "0 4px 20px rgba(255,116,177,0.3)",
      }}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.15 }}
      whileHover={{ scale: 1.02, transition: { duration: 0.2 } }}
    >
      {badge && (
        <div className="absolute top-4 right-4">
          <span
            className="text-xs font-bold px-3 py-1 rounded-full"
            style={{
              backgroundColor: "#FFFFFF",
              color: "#FF74B1",
              fontFamily: "Poppins, sans-serif",
            }}
          >
            {badge}
          </span>
        </div>
      )}

      <div className="p-8 flex flex-row items-center gap-6">
        {/* SVG Icon */}
        <div className="flex-shrink-0">
          <Image src={iconSrc} alt={title} width={64} height={64} />
        </div>

        {/* Text */}
        <div className="flex flex-col gap-2">
          <p
            style={{
              color: "rgba(255,255,255,0.8)",
              fontFamily: "Poppins, sans-serif",
              fontSize: "13px",
            }}
          >
            {subtitle}
          </p>
          <h3
            style={{
              color: "#FFFFFF",
              fontFamily: "Poppins, sans-serif",
              fontWeight: 700,
              fontSize: "18px",
              lineHeight: 1.3,
            }}
          >
            {title}
          </h3>
          <p
            style={{
              color: "#FFFFFF",
              fontFamily: "Poppins, sans-serif",
              fontWeight: 900,
              fontSize: "28px",
            }}
          >
            {discount}
          </p>
          <button
            className="self-start rounded-full"
            style={{
              backgroundColor: "#FFFFFF",
              color: "#FF74B1",
              fontFamily: "Poppins, sans-serif",
              fontWeight: 700,
              fontSize: "13px",
              padding: "8px 20px",
              border: "none",
              cursor: "pointer",
            }}
          >
            {cta}
          </button>
        </div>
      </div>
    </motion.div>
  );
}
