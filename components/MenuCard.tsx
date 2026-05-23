"use client";

import Image from "next/image";
import { motion } from "framer-motion";

interface MenuCardProps {
  name: string;
  price: string;
  description: string;
  category: string;
  iconSrc: string;
  index: number;
}

export default function MenuCard({
  name,
  price,
  description,
  category,
  iconSrc,
  index,
}: MenuCardProps) {
  return (
    <motion.div
      className="bg-white rounded-2xl border overflow-hidden"
      style={{ borderColor: "#f0e6ee", boxShadow: "0 2px 12px rgba(255,116,177,0.08)" }}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ scale: 1.02, transition: { duration: 0.2 } }}
    >
      {/* Card Image — SVG icon, no emoji */}
      <div
        className="flex items-center justify-center"
        style={{ backgroundColor: "#FFF0F7", height: "176px" }}
      >
        <Image
          src={iconSrc}
          alt={name}
          width={80}
          height={80}
        />
      </div>

      {/* Card Body */}
      <div className="p-5">
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3
            style={{
              fontFamily: "Poppins, sans-serif",
              fontWeight: 700,
              fontSize: "15px",
              color: "#464545",
              lineHeight: 1.3,
            }}
          >
            {name}
          </h3>
          <span
            className="flex-shrink-0 px-2 py-1 rounded-full text-white"
            style={{
              backgroundColor: "#FF74B1",
              fontFamily: "Poppins, sans-serif",
              fontSize: "11px",
              fontWeight: 600,
            }}
          >
            {category}
          </span>
        </div>
        <p
          className="mb-3 leading-relaxed"
          style={{ fontFamily: "Poppins, sans-serif", fontSize: "13px", color: "#888" }}
        >
          {description}
        </p>
        <p
          style={{
            fontFamily: "Poppins, sans-serif",
            fontWeight: 700,
            fontSize: "15px",
            color: "#FF74B1",
          }}
        >
          {price}
        </p>
      </div>
    </motion.div>
  );
}
