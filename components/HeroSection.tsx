"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export default function HeroSection() {
  return (
    <section
      className="w-full flex items-center justify-center"
      style={{
        backgroundColor: "#F5F5F5",
        minHeight: "709px",
        paddingTop: "103px",
      }}
    >
      <motion.div
        className="flex flex-col items-center justify-center text-center"
        style={{
          width: "725px",
          minHeight: "143px",
          padding: "10px",
          gap: "10px",
        }}
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
      >
        {/* Big Title */}
        <motion.h1
          style={{
            color: "#FF74B1",
            fontFamily: "Poppins, sans-serif",
            fontWeight: 700,
            fontSize: "100px",
            lineHeight: "100%",
            letterSpacing: "0%",
            textAlign: "center",
            width: "695px",
            height: "87px",
          }}
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
        >
          SISTECH CAFE
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          style={{
            color: "#464545",
            fontFamily: "Poppins, sans-serif",
            fontWeight: 500,
            fontSize: "24px",
            lineHeight: "100%",
            letterSpacing: "0%",
            textAlign: "center",
            width: "705px",
            height: "36px",
          }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25 }}
        >
          Local Coffee brewed by Extraordinary Women in Indonesia
        </motion.p>

        {/* CTA Button */}
        <motion.div
          style={{ marginTop: "8px" }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
        >
          <Link href="/menu">
            <div
              style={{
                backgroundColor: "#FF74B1",
                borderRadius: "10px",
                padding: "10px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
                transition: "opacity 0.2s ease",
              }}
              onMouseEnter={(e) =>
                ((e.currentTarget as HTMLDivElement).style.opacity = "0.9")
              }
              onMouseLeave={(e) =>
                ((e.currentTarget as HTMLDivElement).style.opacity = "1")
              }
            >
              <span
                style={{
                  fontFamily: "Poppins, sans-serif",
                  fontWeight: 500,
                  fontSize: "24px",
                  lineHeight: "100%",
                  color: "#FFFFFF",
                }}
              >
                See our Menu
              </span>
            </div>
          </Link>
        </motion.div>
      </motion.div>
    </section>
  );
}