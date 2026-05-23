"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PromoCard from "@/components/PromoCard";
import SectionTitle from "@/components/SectionTitle";
import Image from "next/image";
import { motion } from "framer-motion";

const promos = [
  {
    title: "Weekend Bliss",
    subtitle: "Setiap Sabtu & Minggu",
    discount: "Buy 1 Get 1",
    badge: "LIMITED",
    cta: "Klaim Sekarang",
    iconSrc: "/icons/promo-b1g1.svg",
  },
  {
    title: "Student Deal",
    subtitle: "Tunjukkan kartu pelajar",
    discount: "Diskon 20%",
    badge: "HOT",
    cta: "Lihat Detail",
    iconSrc: "/icons/promo-student.svg",
  },
  {
    title: "Happy Hour",
    subtitle: "Setiap hari pukul 14.00–17.00",
    discount: "Diskon 15%",
    cta: "Cek Menu",
    iconSrc: "/icons/promo-happy.svg",
  },
  {
    title: "Loyalty Reward",
    subtitle: "10x kunjungan",
    discount: "1 Kopi GRATIS",
    badge: "MEMBER",
    cta: "Daftar Sekarang",
    iconSrc: "/icons/promo-loyalty.svg",
  },
];

export default function PromoPage() {
  return (
    <main>
      <Navbar />
      <section
        className="w-full min-h-screen"
        style={{ paddingTop: "103px", backgroundColor: "#FFFFFF" }}
      >
        <div className="w-full px-5 lg:px-20 py-14 flex flex-col gap-12">

          {/* Header */}
          <SectionTitle
            title="Promo Spesial"
            subtitle="Nikmati penawaran eksklusif dari SISTECH CAFE. Jangan sampai ketinggalan! Stok terbatas!"
          />

          {/* Highlight Banner */}
          <motion.div
            className="w-full rounded-3xl overflow-hidden flex flex-row items-center gap-3 p-6"
            style={{
              background: "linear-gradient(135deg, #FF74B1 0%, #ffb3d9 100%)",
            }}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex-shrink-0" style={{ marginLeft: "auto" }}>
              <Image src="/icons/promo-b1g1.svg" alt="Flash Sale" width={100} height={100} />
            </div>
            <div className="flex flex-col items-center gap-3 text-center" style={{ marginRight: "auto" }}>
              <span
                className="rounded-full px-4 py-1.5"
                style={{
                  backgroundColor: "#FFFFFF",
                  color: "#FF74B1",
                  fontFamily: "Poppins, sans-serif",
                  fontSize: "11px",
                  fontWeight: 800,
                  letterSpacing: "2px",
                  textTransform: "uppercase",
                }}
              >
                Flash Sale
              </span>
              <h2
                style={{
                  color: "#FFFFFF",
                  fontFamily: "Poppins, sans-serif",
                  fontWeight: 900,
                  fontSize: "clamp(24px, 4vw, 44px)",
                }}
              >
                Gratis 1 Kopi Hari Ini!
              </h2>
              <p
                style={{
                  color: "rgba(255,255,255,0.85)",
                  fontFamily: "Poppins, sans-serif",
                  fontSize: "14px",
                }}
              >
                Khusus pelanggan baru SISTECH CAFE. Daftar sekarang dan dapatkan kopi gratis pertamamu.
              </p>
              <button
                className="rounded-full"
                style={{
                  backgroundColor: "#FFFFFF",
                  color: "#FF74B1",
                  fontFamily: "Poppins, sans-serif",
                  fontWeight: 700,
                  padding: "12px 32px",
                  border: "none",
                  cursor: "pointer",
                  fontSize: "14px",
                  marginTop: "4px",
                }}
              >
                Klaim Gratis Kopi
              </button>
            </div>
          </motion.div>

          {/* Promo Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {promos.map((promo, index) => (
              <PromoCard key={promo.title} {...promo} index={index} />
            ))}
          </div>

          <p
            className="text-center"
            style={{ fontFamily: "Poppins, sans-serif", fontSize: "12px", color: "#aaa" }}
          >
            * Syarat & ketentuan berlaku. Promo tidak dapat digabungkan dengan penawaran lain.
          </p>
        </div>
      </section>
      <Footer />
    </main>
  );
}