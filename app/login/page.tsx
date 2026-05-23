"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Eye, EyeOff } from "lucide-react";
import { motion } from "framer-motion";

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(false);

  return (
    <main>
      <Navbar />
      <section
        className="w-full min-h-screen flex items-center justify-center"
        style={{ paddingTop: "103px", backgroundColor: "#F5F5F5" }}
      >
        <motion.div
          className="w-full"
          style={{ maxWidth: "440px", padding: "32px 20px" }}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {/* Card */}
          <div
            className="bg-white flex flex-col gap-6"
            style={{
              borderRadius: "24px",
              boxShadow: "0 4px 40px rgba(255,116,177,0.12)",
              padding: "40px 36px",
            }}
          >
            {/* Header */}
            <div className="text-center flex flex-col gap-1">
              <h1
                style={{
                  fontFamily: "Poppins, sans-serif",
                  fontWeight: 700,
                  fontSize: "22px",
                  color: "#FF74B1",
                }}
              >
                SISTECH CAFE
              </h1>
              <p
                style={{
                  fontFamily: "Poppins, sans-serif",
                  fontSize: "14px",
                  color: "#464545",
                }}
              >
                Masuk ke akun kamu
              </p>
            </div>

            {/* Form */}
            <div className="flex flex-col gap-4">
              {/* Email */}
              <div className="flex flex-col gap-1.5">
                <label
                  style={{
                    fontFamily: "Poppins, sans-serif",
                    fontSize: "13px",
                    fontWeight: 600,
                    color: "#464545",
                  }}
                >
                  Email
                </label>
                <input
                  type="email"
                  placeholder="kamu@email.com"
                  style={{
                    fontFamily: "Poppins, sans-serif",
                    fontSize: "14px",
                    color: "#464545",
                    border: "1.5px solid #e5e5e5",
                    borderRadius: "12px",
                    padding: "12px 16px",
                    outline: "none",
                    width: "100%",
                    transition: "border-color 0.2s",
                  }}
                  onFocus={(e) => (e.target.style.borderColor = "#FF74B1")}
                  onBlur={(e) => (e.target.style.borderColor = "#e5e5e5")}
                />
              </div>

              {/* Password */}
              <div className="flex flex-col gap-1.5">
                <label
                  style={{
                    fontFamily: "Poppins, sans-serif",
                    fontSize: "13px",
                    fontWeight: 600,
                    color: "#464545",
                  }}
                >
                  Password
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="••••••••"
                    style={{
                      fontFamily: "Poppins, sans-serif",
                      fontSize: "14px",
                      color: "#464545",
                      border: "1.5px solid #e5e5e5",
                      borderRadius: "12px",
                      padding: "12px 48px 12px 16px",
                      outline: "none",
                      width: "100%",
                      transition: "border-color 0.2s",
                    }}
                    onFocus={(e) => (e.target.style.borderColor = "#FF74B1")}
                    onBlur={(e) => (e.target.style.borderColor = "#e5e5e5")}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    style={{
                      position: "absolute",
                      right: "14px",
                      top: "50%",
                      transform: "translateY(-50%)",
                      color: "#aaa",
                      background: "none",
                      border: "none",
                      cursor: "pointer",
                    }}
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              {/* Remember Me */}
              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="remember"
                  checked={remember}
                  onChange={(e) => setRemember(e.target.checked)}
                  style={{ width: "16px", height: "16px", accentColor: "#FF74B1", cursor: "pointer" }}
                />
                <label
                  htmlFor="remember"
                  style={{
                    fontFamily: "Poppins, sans-serif",
                    fontSize: "13px",
                    color: "#464545",
                    cursor: "pointer",
                  }}
                >
                  Ingat saya
                </label>
              </div>

              {/* Login Button */}
              <button
                style={{
                  backgroundColor: "#FF74B1",
                  color: "#FFFFFF",
                  fontFamily: "Poppins, sans-serif",
                  fontWeight: 700,
                  fontSize: "14px",
                  padding: "14px",
                  borderRadius: "12px",
                  border: "none",
                  cursor: "pointer",
                  width: "100%",
                  marginTop: "4px",
                  transition: "opacity 0.2s",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.9")}
                onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
              >
                Masuk
              </button>
            </div>

            {/* Divider */}
            <div className="flex items-center gap-3">
              <div style={{ flex: 1, height: "1px", backgroundColor: "#eee" }} />
              <span
                style={{
                  fontFamily: "Poppins, sans-serif",
                  fontSize: "12px",
                  color: "#aaa",
                  flexShrink: 0,
                }}
              >
                atau lanjutkan dengan
              </span>
              <div style={{ flex: 1, height: "1px", backgroundColor: "#eee" }} />
            </div>

            {/* Google Button */}
            <button
              style={{
                width: "100%",
                border: "1.5px solid #e5e5e5",
                borderRadius: "12px",
                padding: "12px",
                fontFamily: "Poppins, sans-serif",
                fontSize: "14px",
                fontWeight: 600,
                color: "#464545",
                backgroundColor: "#FFFFFF",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "10px",
                transition: "border-color 0.2s, color 0.2s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = "#FF74B1";
                e.currentTarget.style.color = "#FF74B1";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = "#e5e5e5";
                e.currentTarget.style.color = "#464545";
              }}
            >
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                <path d="M17.64 9.205c0-.639-.057-1.252-.164-1.841H9v3.481h4.844a4.14 4.14 0 01-1.796 2.716v2.259h2.908c1.702-1.567 2.684-3.875 2.684-6.615z" fill="#4285F4"/>
                <path d="M9 18c2.43 0 4.467-.806 5.956-2.18l-2.908-2.259c-.806.54-1.837.86-3.048.86-2.344 0-4.328-1.584-5.036-3.711H.957v2.332A8.997 8.997 0 009 18z" fill="#34A853"/>
                <path d="M3.964 10.71A5.41 5.41 0 013.682 9c0-.593.102-1.17.282-1.71V4.958H.957A8.996 8.996 0 000 9c0 1.452.348 2.827.957 4.042l3.007-2.332z" fill="#FBBC05"/>
                <path d="M9 3.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.463.891 11.426 0 9 0A8.997 8.997 0 00.957 4.958L3.964 7.29C4.672 5.163 6.656 3.58 9 3.58z" fill="#EA4335"/>
              </svg>
              Masuk dengan Google
            </button>

            {/* Register */}
            <p
              className="text-center"
              style={{ fontFamily: "Poppins, sans-serif", fontSize: "13px", color: "#464545" }}
            >
              Belum punya akun?{" "}
              <span style={{ color: "#FF74B1", fontWeight: 600, cursor: "pointer" }}>
                Daftar sekarang
              </span>
            </p>
          </div>
        </motion.div>
      </section>
      <Footer />
    </main>
  );
}
