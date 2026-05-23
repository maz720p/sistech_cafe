"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { href: "/menu", label: "Menu" },
  { href: "/about", label: "About Us" },
  { href: "/promo", label: "Promo" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  return (
    <nav
      className="fixed top-0 left-0 right-0 w-full z-50 bg-white"
      style={{
        boxShadow: "0 4px 4px 0 rgba(0,0,0,0.25)",
        height: "103px",
      }}
    >
      <div
        className="w-full flex items-center justify-between"
        style={{ padding: "15px 20px", height: "103px" }}
      >
        {/* Logo */}
        <Link href="/" className="flex-shrink-0">
          <div
            style={{
              width: "215px",
              height: "62px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <span
              style={{
                color: "#FF74B1",
                fontSize: "24px",
                fontFamily: "Poppins, sans-serif",
                fontWeight: 700,
                width: "195px",
                height: "42px",
                display: "flex",
                alignItems: "center",
              }}
            >
              SISTECH CAFE
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-10">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="relative group flex items-center justify-center"
              style={{
                color: pathname === link.href ? "#FF74B1" : "#000000",
                fontFamily: "Poppins, sans-serif",
                fontWeight: 500,
                fontSize: "24px",
                lineHeight: "100%",
                letterSpacing: "0%",
                textDecoration: "none",
                height: "56px",
                padding: "10px",
                gap: "10px",
              }}
            >
              {link.label}
              <span
                style={{
                  position: "absolute",
                  bottom: "6px",
                  left: "10px",
                  right: "10px",
                  height: "2px",
                  backgroundColor: "#FF74B1",
                  width: pathname === link.href ? "calc(100% - 20px)" : "0",
                  transition: "width 0.3s ease",
                }}
                className="group-hover:!w-[calc(100%-20px)]"
              />
            </Link>
          ))}

          {/* Login Button */}
          <Link href="/login">
            <div
              style={{
                width: "116px",
                height: "56px",
                backgroundColor: "#FF74B1",
                borderRadius: "10px",
                padding: "10px",
                gap: "10px",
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
                  letterSpacing: "0%",
                  color: "#FFFFFF",
                }}
              >
                Login
              </span>
            </div>
          </Link>
        </div>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
          style={{ color: "#464545" }}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="md:hidden bg-white overflow-hidden border-t"
            style={{ borderColor: "#f0f0f0" }}
          >
            <div className="flex flex-col gap-5 px-5 py-6">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.08 }}
                >
                  <Link
                    href={link.href}
                    style={{
                      color: pathname === link.href ? "#FF74B1" : "#000000",
                      fontFamily: "Poppins, sans-serif",
                      fontWeight: 500,
                      fontSize: "24px",
                      lineHeight: "100%",
                    }}
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
              >
                <Link href="/login">
                  <div
                    style={{
                      width: "116px",
                      height: "56px",
                      backgroundColor: "#FF74B1",
                      borderRadius: "10px",
                      padding: "10px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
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
                      Login
                    </span>
                  </div>
                </Link>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}